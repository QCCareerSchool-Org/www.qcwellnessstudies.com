import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound, redirect } from 'next/navigation';
import type { FC } from 'react';
import { Fragment } from 'react';

import { Processing } from './processing';
import { SetCookie } from '@/components/setCookie';
import { TelephoneNumber } from '@/components/TelephoneNumber';
import type { UserValues } from '@/domain/userValues';
import AlexMyersSignatureImage from '@/images/alex-myers.png';
import { addToIDevAffiliate } from '@/lib/addToIDevAffiliate';
import { createBrevoContact } from '@/lib/brevoAPI';
import { fbPostPurchase } from '@/lib/facebookConversionAPI';
import { fetchEnrollment } from '@/lib/fetchEnrollment';
import { getParam } from '@/lib/getParam';
import { getServerData } from '@/lib/getServerData';
import { createJwt } from '@/lib/jwt';
import { pageMetadata } from '@/lib/pageMetadata';
import { sendEnrollmentEmail } from '@/lib/sendEnrollmentEmail';
import { siteUrl } from '@/lib/siteUrl';
import { toE164 } from '@/lib/toE164';

export const metadata: Metadata = pageMetadata({
  title: 'Welcome to the School',
  description: 'Your enrollment has been received and will be processed quickly. You will receive an email within the next business day containing login information to your online student center.',
  canonical: '/welcome-to-the-school',
  noIndex: true,
});

const precision = 2;
const brevoStudentListId = 22;

const formatDate = (d: Date): string => {
  const fieldLength = 2;
  return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(fieldLength, '0')}-${d.getDate().toString().padStart(fieldLength, '0')}`;
};

const WelcomeToTheSchoolPage: FC<PageProps<'/welcome-to-the-school'>> = async props => {
  const { date, clientIp, fbc, fbp, userAgent } = await getServerData(props.searchParams);
  const searchParams = await props.searchParams;
  const enrollmentIdParam = getParam(searchParams.enrollmentId);
  const codeParam = getParam(searchParams.code);

  if (typeof enrollmentIdParam === 'undefined' || typeof codeParam === 'undefined') {
    redirect('/');
  }

  const enrollmentId = parseInt(enrollmentIdParam, 10);
  if (isNaN(enrollmentId)) {
    redirect('/');
  }

  const enrollmentResult = await fetchEnrollment(enrollmentId, codeParam);
  if (!enrollmentResult.success) {
    redirect('/');
  }

  if (!enrollmentResult.value.complete || !enrollmentResult.value.success) {
    notFound();
  }

  const enrollment = {
    ...enrollmentResult.value,
    // normalize to E.164 when possible, keeping the original value otherwise
    telephoneNumber: toE164(enrollmentResult.value.telephoneNumber, enrollmentResult.value.countryCode) ?? enrollmentResult.value.telephoneNumber,
  };

  if (!enrollment.emailed) {
    // send email
    const sendEmailResult = await sendEnrollmentEmail(enrollmentId, codeParam);
    if (!sendEmailResult.success) {
      console.error(sendEmailResult.error);
    }

    // create Brevo contact
    try {
      await createBrevoContact(enrollment.emailAddress, enrollment.firstName, enrollment.lastName, enrollment.countryCode, enrollment.provinceCode, { STATUS_WELLNESS_STUDENT: true }, [ brevoStudentListId ]);
    } catch (err) {
      console.error(err);
    }

    // iDevAffiliate
    try {
      await addToIDevAffiliate(enrollment, clientIp);
    } catch (err) {
      console.error(err);
    }

    // Facebook
    if (enrollment.transactionTime === null || date - enrollment.transactionTime.getTime() < 7 * 24 * 60 * 60 * 1000) {
      try {
        await fbPostPurchase(enrollment, `${siteUrl}/welcome-to-the-school`, clientIp, userAgent, fbc, fbp);
      } catch (err) {
        console.error(err);
      }
    }
  }

  // the enrollment supplies every user value, so nothing is kept from the existing cookie
  const userValues: UserValues = {
    emailAddress: enrollment.emailAddress,
    firstName: enrollment.firstName,
    lastName: enrollment.lastName,
    telephoneNumber: enrollment.telephoneNumber,
    city: enrollment.city,
    countryCode: enrollment.countryCode,
  };
  if (enrollment.provinceCode) {
    userValues.provinceCode = enrollment.provinceCode;
  }
  const jwt = await createJwt(userValues);

  return (
    <>
      <SetCookie name="user" value={jwt} domain="qcwellnessstudies.com" />
      <Processing enrollment={enrollment} />

      <section id="thankyouSection">
        <div className="container">
          <div className="row row d-flex align-items-center mb-3 mt-3">
            <div className="col-12 col-sm-10 col-md-8 col-lg-8">
              <h1 className="text-dark">Thank You for Enrolling with QC Wellness Studies!</h1>
              <p>Your enrollment has been received and will be processed quickly. You will receive an email within the next business day containing login information to your online student center. If you don&apos;t see an email from us, please check your spam folder.</p>
              <p>If you have any questions regarding the course, or if you want to discuss your goals, our friendly and knowledgeable student support advisors are available 7 days a week by email at <a href="mailto:info@qcwellnessstudies.com">info@qcwellnessstudies.com</a> or by phone at <TelephoneNumber />. We would be delighted to speak with you and assist you in any way we can. We hope your learning experience with us will be enjoyable, interesting, and valuable.</p>
              <p className="lead">Remember, we want to develop a personal relationship with you and be readily available for you whenever you need us.</p>
              <p className="text-dark"><strong>Best of luck with your studies!</strong></p>
              <p className="lead">Sincerely,</p>
              <p className="text-dark"><Image src={AlexMyersSignatureImage} className="text-center" alt="Alex Myers" /><br /><strong>Director</strong> QC Career School</p>
            </div>
          </div>
        </div>
      </section>

      <section id="detailsSection" className="bg-light text-dark">
        <div className="container">
          <h2>Enrollment Details</h2>
          <div className="row">
            <div className="col-12 col-md-10 col-lg-8 col-xl-6">
              <table id="enrollmentTable" className="mb-4 w-100">
                <tbody>
                  <tr>
                    <td><strong>Name</strong></td>
                    <td>{enrollment.firstName} {enrollment.lastName}</td>
                  </tr>
                  <tr>
                    <td><strong>Address</strong></td>
                    <td>
                      {enrollment.address1}<br />
                      {enrollment.address2 && <>{enrollment.address2}<br /></>}
                      {enrollment.city} {enrollment.provinceName} {enrollment.postalCode}<br />
                      {enrollment.countryName}
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Currency</strong></td>
                    <td>{enrollment.currencyName}</td>
                  </tr>
                  <tr>
                    <td><strong>Payment Plan</strong></td>
                    <td>{enrollment.paymentPlan === 'full' ? 'Full Payment' : 'Installment Plan'}</td>
                  </tr>
                  {enrollment.paymentPlan !== 'full' && (
                    <>
                      <tr>
                        <td><strong>Payment Day</strong></td>
                        <td>{enrollment.paymentDay}</td>
                      </tr>
                      <tr>
                        <td><strong>Installments Start</strong></td>
                        <td>{formatDate(enrollment.paymentDate)}</td>
                      </tr>
                    </>
                  )}
                  {enrollment.courses.map((c, i) => (
                    <Fragment key={i}>
                      <tr>
                        <td colSpan={2}><h6 className="mt-4 mb-0">{c.name}</h6></td>
                      </tr>
                      <tr>
                        <td><strong>Cost</strong></td>
                        <td>{enrollment.currencySymbol}{c.baseCost.toFixed(precision)}</td>
                      </tr>
                      {c.planDiscount > 0 && (
                        <tr>
                          <td><strong>Discount</strong></td>
                          <td>&minus;{enrollment.currencySymbol}{c.planDiscount.toFixed(precision)}</td>
                        </tr>
                      )}
                      {c.discount > 0 && (
                        <tr>
                          <td><strong>Special Discount</strong></td>
                          <td>&minus;{enrollment.currencySymbol}{c.discount.toFixed(precision)}</td>
                        </tr>
                      )}
                      <tr>
                        <td><strong>Today&apos;s Deposit</strong></td>
                        <td>{enrollment.currencySymbol}{c.deposit.toFixed(precision)}</td>
                      </tr>
                      <tr>
                        <td><strong>Monthly Installment</strong></td>
                        <td>{enrollment.currencySymbol}{c.installment.toFixed(precision)}</td>
                      </tr>
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="col-12 col-xl-6">
              <table className="table table-bordered text-dark">
                <tbody>
                  <tr>
                    <td>Reference Code</td>
                    <td>{enrollment.authorizationId}</td>
                  </tr>
                  <tr>
                    <td>PAN</td>
                    <td>{enrollment.maskedPan}</td>
                  </tr>
                  <tr>
                    <td>Amount Processed</td>
                    <td>{enrollment.deposit.toFixed(precision)} {enrollment.currencyCode}</td>
                  </tr>
                  <tr>
                    <td>Time</td>
                    <td>{enrollment.transactionTime?.toISOString()}</td>
                  </tr>
                  <tr>
                    <td>Auth Code</td>
                    <td>{enrollment.authCode}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p>If you would like to make changes to your account, please contact the School at your earliest convenience by phone or email.</p>
        </div>
      </section>
    </>
  );
};

export default WelcomeToTheSchoolPage;
