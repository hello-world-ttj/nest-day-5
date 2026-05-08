import { Component } from '@angular/core';
import { Accordion } from '../../components/accordion/accordion';

@Component({
  selector: 'app-contact-us',
  imports: [Accordion],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs {
  faqs = [
    { title: 'What is your return policy?', content: 'You can return any unused item within 30 days of purchase for a full refund.' },
    { title: 'Do you offer international shipping?', content: 'Yes, we ship to over 50 countries worldwide. Shipping costs will apply and will be added at checkout.' },
    { title: 'How can I track my order?', content: 'Once your order ships, we will send you an email with a tracking number and a link to trace its journey.' },
    { title: 'Are your products covered by a warranty?', content: 'All our products come with a 1-year limited warranty covering manufacturing defects.' }
  ];
}
