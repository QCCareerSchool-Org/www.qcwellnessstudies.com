import { CaptchaProvider } from './CaptchaProvider';
import { LocationProvider } from './LocationProvider';
import { ScreenWidthProvider } from './ScreenWidthProvider';
import { ScrollPositionProvider } from './ScrollPositionProvider';
import { UserValuesProvider } from './userValuesProvider';
import type { UserValues } from '@/domain/userValues';

const reCaptchaKey = process.env.NEXT_PUBLIC_RECAPTCHA_KEY;

interface Props {
  userValues?: UserValues;
}

export const Provider: React.FC<React.PropsWithChildren<Props>> = ({ children, userValues }) => (
  <UserValuesProvider {...userValues}>
    <LocationProvider>
      <ScreenWidthProvider>
        <ScrollPositionProvider>
          <CaptchaProvider reCaptchaKey={reCaptchaKey}>
            {children}
          </CaptchaProvider>
        </ScrollPositionProvider>
      </ScreenWidthProvider>
    </LocationProvider>
  </UserValuesProvider>
);
