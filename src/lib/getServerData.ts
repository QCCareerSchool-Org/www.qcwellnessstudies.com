import 'server-only';

import { cookies, headers } from 'next/headers';

import { getParam } from './getParam';
import { decodeJwt } from './jwt';
import type { UserValues } from '@/domain/userValues';
import { isUserValues } from '@/domain/userValues';

export interface BaseData {
  countryCode: string;
  provinceCode: string | null;
  clientIp: string | null;
  userAgent: string | null;
  url: string | null;
  userValues: UserValues | null;
  fbc?: string;
  fbp?: string;
}

export interface DataWithDate extends BaseData {
  date: number;
  leadId?: string;
}

/** Reads the visitor's stored values from the encrypted "user" cookie */
export const getUserValues = async (): Promise<UserValues | undefined> => {
  const jwt = (await cookies()).get('user')?.value;
  const result = jwt ? await decodeJwt(jwt) : undefined;
  const raw = result?.success ? result.value : undefined;
  return raw && isUserValues(raw) ? raw : undefined;
};

export function getServerData(): Promise<BaseData>;

export function getServerData(
  searchParams: Promise<Record<string, string | string[] | undefined>>,
): Promise<DataWithDate>;

export async function getServerData(
  searchParams?: Promise<Record<string, string | string[] | undefined>>,
): Promise<BaseData | DataWithDate> {
  const [ headersList, cookieStore, userValues ] = await Promise.all([ headers(), cookies(), getUserValues() ]);
  const countryCodeHeader = headersList.get('x-vercel-ip-country');
  // fall back to Maryland when the location is unknown
  const [ countryCode, provinceCode ] = countryCodeHeader
    ? [ countryCodeHeader, headersList.get('x-vercel-ip-country-region') ]
    : [ 'US', 'MD' ];
  const clientIp = headersList.get('x-vercel-ip');
  const userAgent = headersList.get('user-agent');
  const url = headersList.get('next-url');
  let date = Date.now();

  const fbc = cookieStore.get('_fbc')?.value;
  const fbp = cookieStore.get('_fbp')?.value;

  const base: BaseData = { countryCode, provinceCode, clientIp, userAgent, url, userValues: userValues ?? null, fbc, fbp };

  if (!searchParams) {
    return base;
  }

  const parameters = await searchParams;
  const leadId = getParam(parameters.leadId);

  // allow overriding the date when not in production
  if (process.env.VERCEL_ENV !== 'production') {
    const dateOverrideParameter = getParam(parameters.date);
    if (dateOverrideParameter) {
      date = Date.parse(dateOverrideParameter);
    }
  }

  return { ...base, date, leadId };
};
