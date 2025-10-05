public with sharing class HelloWorldController {
    @AuraEnabled(cacheable=true)
    public static String getHelloWorld() {
        return 'Hello, Worldwldfajld';
    }
}