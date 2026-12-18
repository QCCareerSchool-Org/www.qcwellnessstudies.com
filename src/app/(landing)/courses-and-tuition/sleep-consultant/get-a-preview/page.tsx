import type { Metadata } from 'next';
import { headers } from 'next/headers';
import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';

import { PreviewHeader } from './previewHeader';
import HeroBackgroundImage from '@/app/(main)/courses-and-tuition/sleep-consultant/hero-bg.jpg';
import { ActiveCampaignForm } from '@/components/ActiveCampaignForm';
import { BackgroundImage } from '@/components/BackgroundImage';
import { GuaranteeSection } from '@/components/GuaranteeSection';
import { IncludedSection } from '@/components/IncludedSection';
import { TestimonialSection } from '@/components/Testimonial';
import { WhyChoose } from '@/components/WhyChose';
import RequireBackgroundImage from '@/images/bg-white-green-light.jpg';
import CertificationImage from '@/images/certification-pscp.png';
import IconComprehensive from '@/images/icon-comprehensive.svg';
import IconFlexible from '@/images/icon-flexible.svg';
import IconTutor from '@/images/icon-tutor.svg';
import { getAdClick } from '@/lib/getAdClick';
import { getParam } from '@/lib/getParam';
import { getServerData } from '@/lib/getServerData';

export const metadata: Metadata = {
  title: 'Pediatric Sleep Consultant Course Preview',
  description: "If you're interested in becoming a professional sleep consultant, get a preview of QC's sleep consultant certification course here!",
  alternates: { canonical: '/courses-and-tuition/sleep-consultant/get-a-preview' },
};

const courses = [ 'sl' ];

const Page: FC<PageProps<'/courses-and-tuition/sleep-consultant/get-a-preview'>> = async props => {
  const searchParams = await props.searchParams;
  const { gclid, gbraid, wbraid, msclkid, sessionAttributes } = await getAdClick(props.searchParams);
  const utmSource = getParam(searchParams.utm_source);
  const utmMedium = getParam(searchParams.utm_medium);
  const utmCampaign = getParam(searchParams.utm_campaign);
  const utmContent = getParam(searchParams.utm_content);
  const utmTerm = getParam(searchParams.utm_term);
  const referrer = (await headers()).get('referer');
  const { countryCode } = await getServerData();

  return (
    <>
      <section id="formSection">
        <PreviewHeader />
        <BackgroundImage src={HeroBackgroundImage} />
        <div className="container text-light">
          <div className="row justify-content-center align-items-center">
            <div className="col-12 col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-0 text-center order-lg-1">
              <Image src={CertificationImage} className="d-none d-md-inline mb-3 mb-md-4" alt="PSCP logo" />
              <h1 className="h2 text-light mb-5">Become a Certified Professional Pediatric Sleep Consultant Online</h1>
            </div>
            <div className="col-12 col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-0 order-lg-0">
              <a className="anchor" id="form" />
              <div className="card text-dark mb-3 p-sm-3">
                <div className="card-body">
                  <h2 className="h5 sans-serif">Get a <strong className="text-dark">free course preview</strong> and find out how you can get certified!</h2>
                  <hr className="border-secondary" />
                  <ActiveCampaignForm
                    successLocation={`${process.env.NEXT_PUBLIC_HOST ?? 'https://www.qcwellnessstudies.com'}/courses-and-tuition/sleep-consultant/thank-you`}
                    requiredIds={[ 61n ]}
                    optionalIds={[ 58n ]}
                    gclid={gclid}
                    gbraid={gbraid}
                    wbraid={wbraid}
                    msclkid={msclkid}
                    sessionAttributes={sessionAttributes}
                    utmSource={utmSource}
                    utmMedium={utmMedium}
                    utmCampaign={utmCampaign}
                    utmContent={utmContent}
                    utmTerm={utmTerm}
                    placeholders
                    courseCodes={courses}
                    referrer={referrer}
                    countryCode={countryCode}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="requireSection" className="bg-light">
        <BackgroundImage src={RequireBackgroundImage} />
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
              <p className="h3 text-dark">In this course preview, you&apos;ll learn</p>
              <ul>
                <li>Why <b>pediatric</b> sleep consulting is a rewarding and <b>lucrative career choice</b></li>
                <li>How QC's online learning system works, and why it's <b>perfect for you</b></li>
                <li>How you can get certified as a sleep consultant <b>without ever leaving home</b></li>
                <li>What your career opportunities are, and how you can launch your <b>own sleep consulting business</b></li>
                <li>What's included in the course, including <b>sample assignments</b></li>
                <li>A full breakdown of the course's tuition and available <b>payment plans</b></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="whySection">
        <WhyChoose
          subheader="Get certified faster with a fully online sleep consultant course!"
          sections={[
            {
              title: 'Comprehensive',
              text: 'You won\'t learn just one proprietary method of sleep coaching. QC provides advanced training in every sleep consulting method, so you\'ll be well prepared to pick and choose the right method for your clients\' needs.',
              icon: IconComprehensive as StaticImageData,
            },
            {
              title: 'Expert Led',
              text: 'Learn from professional sleep consultants. QC\'s tutors have helped hundreds of families with their sleep needs. You\'ll benefit from your tutor\'s detailed feedback on every one of your assignments. ',
              icon: IconTutor as StaticImageData,
            },
            {
              title: 'Flexible',
              text: 'You don\'t have to worry about stressful due dates or tests. You can get started whenever you want and work through the course at a pace that works for you. Get certified quickly, or take your time.',
              icon: IconFlexible as StaticImageData,
            },
          ]}
          courses={courses}
          hideButton
        />
      </section>

      <IncludedSection certification="Professional Pediatric Sleep Consultant" className="bg-light" />

      <TestimonialSection id="TD_0001" />

      <GuaranteeSection />

      <section className="text-center">
        <div className="container">
          <h2>Get Started Today!</h2>
          <p className="text-center text-uppercase"><Link href="#form" className="btn btn-secondary btn-lg mb-4">Request a Course Preview</Link></p>
        </div>
      </section>
    </>
  );
};

export default Page;
