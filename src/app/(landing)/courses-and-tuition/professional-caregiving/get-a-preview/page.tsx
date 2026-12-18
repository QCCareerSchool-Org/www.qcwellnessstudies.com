import type { Metadata } from 'next';
import { headers } from 'next/headers';
import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';

import HeroBackgroundImage from '@/app/(main)/courses-and-tuition/professional-caregiving/preview-hero-bg.jpg';
import { BackgroundImage } from '@/components/BackgroundImage';
import { BrevoForm } from '@/components/BrevoForm';
import { WhyChoose } from '@/components/WhyChose';
import WhiteGreenBackgroundImage from '@/images/bg-white-green-light.jpg';
import IconAffordable from '@/images/icon-affordable.svg';
import IconComprehensive from '@/images/icon-comprehensive.svg';
import FCGPCertificationImage from '@/images/icon-fcgp.png';
import IconFlexible from '@/images/icon-flexible.svg';
import { getAdClick } from '@/lib/getAdClick';
import { getParam } from '@/lib/getParam';

const brevoListId = 24;
const brevoEmailTemplateId = 59;
const courses = [ 'fc' ];

export const metadata: Metadata = {
  title: 'Get a Caregiver Course Preview',
  description: 'If you\'re interested in becoming a caregiver, get a preview of QC\'s Caregiver certifiation course here!',
  alternates: { canonical: '/courses-and-tuition/professional-caregiving/get-a-preview' },
};

const Page: FC<PageProps<'/courses-and-tuition/professional-caregiving/get-a-preview'>> = async props => {
  const searchParams = await props.searchParams;
  const { gclid, gbraid, wbraid, msclkid, sessionAttributes } = await getAdClick(props.searchParams);
  const referrer = (await headers()).get('referer');

  return (
    <>
      <section id="formSection">
        <BackgroundImage src={HeroBackgroundImage} objectPosition="20% 0%" priority />
        <div className="container text-light">
          <div className="row">
            <div className="col-12 col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-0 text-center">
              <Image src={FCGPCertificationImage} className="d-none d-sm-inline mb-3 mb-md-4" alt="FCGP logo" />
              <h1 className="text-light mb-5">Online Caregiver Course</h1>
              <h2>Get Certified From Home</h2>
            </div>
            <div className="col-12 col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-0">
              <a className="anchor" id="form" />
              <div className="card text-dark mb-3 p-sm-3">
                <div className="card-body">
                  <h2 className="h5 sans-serif">Get a <strong className="text-dark">free course preview</strong> and find out how you can start your career!</h2>
                  <hr className="border-secondary" />
                  <BrevoForm
                    successLocation={`${process.env.NEXT_PUBLIC_HOST ?? 'https://www.qcwellnessstudies.com'}/courses-and-tuition/professional-caregiving/thank-you`}
                    listId={brevoListId}
                    emailTemplateId={brevoEmailTemplateId}
                    gclid={gclid}
                    gbraid={gbraid}
                    wbraid={wbraid}
                    msclkid={msclkid}
                    sessionAttributes={sessionAttributes}
                    utmSource={getParam(searchParams.utm_source)}
                    utmMedium={getParam(searchParams.utm_medium)}
                    utmCampaign={getParam(searchParams.utm_campaign)}
                    utmContent={getParam(searchParams.utm_content)}
                    utmTerm={getParam(searchParams.utm_term)}
                    placeholders
                    courseCodes={courses}
                    referrer={referrer}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="requireSection" className="bg-light">
        <BackgroundImage src={WhiteGreenBackgroundImage} />
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
              <p className="h3 text-dark">Join one of the fastest-growing industries in North America!</p>
              <ul>
                <li>Caregivers are in high demand. Caregiving jobs are everywhere!</li>
                <li>An Independent caregiver can earn a very good salary by direct billing clients.</li>
                <li>Most certified caregivers are eligible for billing certain Medicaid programs.</li>
                <li>Work in a field where you get to help people every single day.</li>
                <li>Get certified online without having to leave your home!</li>
              </ul>
              <p className="h3 text-dark">Get a free course preview to learn more!</p>
            </div>
          </div>
        </div>
      </section>

      <section id="whySection">
        <WhyChoose
          subheader="Get certified faster with a fully online caregiving course!"
          sections={[
            {
              title: 'Affordable',
              text: 'Since QC\'s course is fully online, you don\'t have to pay surcharges for attending lectures or webinars. You complete the full course from home.',
              icon: IconAffordable as StaticImageData,
            },
            {
              title: 'Flexible',
              text: 'No start dates, no deadlines, no mandatory webinars! This course is completely self-directed and self-paced. Get certified quickly or take your time.',
              icon: IconFlexible as StaticImageData,
            },
            {
              title: 'Comprehensive',
              text: 'The course prepares you to work in different environments with all types of people. Experience the full range of caregiving services to be better prepared for starting your career!',
              icon: IconComprehensive as StaticImageData,
            },
          ]}
          courses={[ 'fc' ]}
          hideButton={true}
        />
      </section>

      <section className="bg-light text-center">
        <div className="container">
          <h2>Get Started Today!</h2>
          <p className="text-center text-uppercase"><Link href="#form" className="btn btn-secondary btn-lg mb-4">Request a Course Preview</Link></p>
        </div>
      </section>
    </>
  );
};

export default Page;
