import Navbar from '@/app/components/navbar'
import React from 'react'

const page = () => {
  return (
    <>
     <div>
    <div className="top-0">
      <Navbar />
    </div>
    <div className="flex justify-center items-center mt-30">
      <h1 className="font-bold text-4xl">Refund and Cancellation Policy</h1>
    </div>
    <div>
      <div className="max-w-screen-lg mx-auto">
        <div className="flex mt-16">
          <div>
            <h1>
              <b className='text-lg'>Refund Policy</b>
            </h1>
          </div>
        </div>

        <div className="mt-3">
        At InterviewGod.Ai, we have a strict no-refund policy. Please review the terms below:
        </div>
      </div>
      <div className='max-w-screen-lg mx-auto mt-2'>
      <ul className="list-none counter-reset-list">
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
    <b>No Refunds</b>
    <div className='ms-6'>We do not offer refunds for any products, services, subscriptions, or credits purchased on our platform.</div>
  </li>
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
    <b>Non-Refundable Subscriptions and Credits</b>
    <div className='ms-6'>All subscriptions and credits are non-refundable once purchased.</div>
  </li>
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
   <b> No Refund Process </b>
   <div className='ms-6'>As no refunds are provided, there is no process for requesting one.</div>
  </li>
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
   <b> No Cancellations </b>
   <div className='ms-6'>We do not process cancellations of subscriptions for refunds.</div>
  </li>
</ul>
</div>
<hr className='mt-8 mb-8'/>
<div className="max-w-screen-lg mx-auto">
        <div className="flex mt-16">
          <div>
            <h1>
              <b className='text-lg'>Cancellation Policy</b>
            </h1>
          </div>
        </div>

        <div className="mt-3">
        Users can cancel their subscriptions at any time, but the following terms apply:
        </div>
        <div className='max-w-screen-lg mx-auto mt-2'>
      <ul className="list-none counter-reset-list">
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
    <b>Cancellation without Refund</b>
    <div className='ms-6'>While users may cancel their subscriptions, no refunds or prorated amounts will be issued, regardless of usage.</div>
  </li>
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
    <b>Starter Plan Availability</b>
    <div className='ms-6'>Although we do not offer a trial period, users can try our platform through the starter plan, which does not require a paid subscription.</div>
  </li>
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
   <b>No Notice Period</b>
   <div className='ms-6'>Users can cancel their subscriptions at any time, with no advance notice required.</div>
  </li>
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
   <b> Expiration of Unused Credits </b>
   <div className='ms-6'>Upon cancellation, any unused credits will expire, and no refunds or transfers will be provided.</div>
  </li>
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
   <b> Cancellation Process </b>
   <div className='ms-6'>Users can cancel their subscriptions directly from their dashboard. Alternatively, they can request a cancellation by contacting us at hello@interviewgod.ai.</div>
  </li>
  <li className="mb-2 pl-6 before:content-[counter(list-item)'.'] before:font-bold before:mr-2 before:counter-increment-list-item">
   <b> No Prorated Refunds </b>
   <div className='ms-6'>We do not offer prorated refunds or credits for partial usage of our services.</div>
  </li>
</ul>
</div>
      </div>
      <hr className='mt-8 mb-8'/>
      <div className='max-w-screen-lg mx-auto'>For any questions or further assistance regarding refunds or cancellations, please reach out to us at hello@interviewgod.ai.</div>
    </div>
  </div>
    
</>
  )
}

export default page
