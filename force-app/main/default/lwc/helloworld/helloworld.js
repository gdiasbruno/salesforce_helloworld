import { LightningElement, wire } from 'lwc';
import getHelloWorld from '@salesforce/apex/HelloWorldController.getHelloWorld';

export default class Helloworld extends LightningElement {
    @wire(getHelloWorld)
    message;
}