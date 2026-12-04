'use client';

import Image from 'next/image';
import type { FC } from 'react';
import Modal from 'react-bootstrap/Modal';
import { IoMdDownload } from 'react-icons/io';

import { BackgroundImage } from '@/components/BackgroundImage';
import { useToggle } from '@/hooks/useToggle';
import A4Image from '@/images/A4.jpg';
import B3Image from '@/images/B3.jpg';
import GreenWhiteBackgroundImage from '@/images/bg-white-green-light.jpg';

export const SampleAssignments: FC = () => {
  const [ popup1, handleToggle1 ] = useToggle();
  const [ popup2, handleToggle2 ] = useToggle();

  return (
    <>
      <Modal show={popup1} onHide={handleToggle1} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Assignment A4</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0">
          <Image className="img-fluid d-block" src={A4Image} alt="Sample Assignment A4" />
        </Modal.Body>
        <Modal.Footer className="bg-dark text-white justify-content-between border-0">
          <a href="/sample-assignments/A4.pdf" className="ml-1"><IoMdDownload className="mr-1" />Download A4.pdf</a>
          <button type="button" className="btn btn-secondary" onClick={handleToggle1}>Close</button>
        </Modal.Footer>
      </Modal>

      <Modal show={popup2} onHide={handleToggle2} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Assignment B3</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0">
          <Image className="img-fluid d-block" src={B3Image} alt="Sample Assignment B3" />
        </Modal.Body>
        <Modal.Footer className="bg-dark text-white justify-content-between border-0">
          <a href="/sample-assignments/B3.pdf" className="ml-1"><IoMdDownload className="mr-1" />Download B3.pdf</a>
          <button type="button" className="btn btn-secondary" onClick={handleToggle2}>Close</button>
        </Modal.Footer>
      </Modal>

      <a className="anchor" id="sampleAssignment" />
      <section id="sampleAssignmentSection">
        <BackgroundImage src={GreenWhiteBackgroundImage} />
        <div className="container text-center">
          <h2 className="text-center text-dark">Sample Assignments</h2>
          <p className="mb-5">Your course assignments are designed to test your ability to apply foundational sleep consulting concepts and practices. You&apos;ll be tested on everything from your knowledge of sleep training methodologies to your ability to make personalized recommendations for client scenarios. You&apos;ll also have the opportunity to complete your first practical sleep consulting session.<strong> Click below to preview or download two assignments that are a part of the course.</strong></p>
          <div className="row text-center">
            <div className="col-12 col-md-6 col-lg-5 offset-lg-1 mb-4 d-flex">
              <div className="card">
                <div className="h3 text-light card-header bg-dark">Assignment A4</div>
                <div className="card-body d-flex">
                  <div className="d-flex flex-column justify-content-between">
                    <p>In addition to providing guidance on sleep training, sleep consultants offer advice onother crucial factors that tie into good sleep, including the sleep environment. In this practical assignment, you&apos;ll photograph and evaluate the sleep space of a friend or relative&apos;s infant.</p>
                    <button type="button" className="btn btn-primary" onClick={handleToggle1}>Assignment A4</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-5 offset-lg-1 mb-4 order-md-2 d-flex">
              <div className="card">
                <div className="h3 text-light card-header bg-dark">Assignment B3</div>
                <div className="card-body d-flex">
                  <div className="d-flex flex-column justify-content-between">
                    <p>Every client&apos;s situation will be a little different. In this assignment, you&apos;ll read a client scenario and begin developing a customized sleep plan to address the client&apos;s needs. This is the kind of work you&apos;ll do every day when you start taking on your own clients.</p>
                    <button type="button" className="btn btn-primary" onClick={handleToggle2}>Assignment B3</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
