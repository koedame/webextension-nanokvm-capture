# Store listing notes for NanoKVM Capture

This file describes what the extension does, in the shape of the Chrome Web Store developer form: its purpose, why each permission is needed, and what data it handles. It is a description of the implementation, not a copy of what is declared in the store dashboard; the data-usage disclosure shown on the store listing is broader than what is written here (it lists user activity and website content), and where the two differ, this file and the privacy policy describe what the extension actually does. The privacy policy itself is [PRIVACY_POLICY.md](./PRIVACY_POLICY.md).

To facilitate the compliance of your extension with the Chrome Web Store Developer Program Policies, you are required to provide the information listed below. The information provided in this form will be shared with the Chrome Web Store team. Please ensure that the information provided is accurate, as it will improve the review time of your extension and decrease the risk of this version being rejected.


## Single purpose

An extension must have a single purpose that is narrow and easy-to-understand.

### Single purpose description

```
NanoKVM Capture is a Chrome extension designed specifically to enhance NanoKVM's functionality by adding screenshot and video recording capabilities. This extension allows users to capture and record their NanoKVM remote desktop sessions directly from their browser, providing essential documentation and troubleshooting capabilities for system administrators and users working with NanoKVM-managed devices.
```

## Permission justification

A permission is either one of a list of known strings, such as "activeTab", or a match pattern giving access to one or more hosts.
Remove any permission that is not needed to fulfill the single purpose of your extension. Requesting an unnecessary permission will result in this version being rejected.

### Host permission justification

```
The content script is matched against all http and https pages because a NanoKVM can be reached at any address on the user's network. The script does nothing unless the page is a NanoKVM web interface. No separate host permissions are requested.
```

### Are you using remote code?

[x] No, I am not using Remote code
[] Yes, I am using Remote code


### Justification

```
This extension executes all code locally and does not use any remote code. All functionality is provided by code contained within the extension itself.
```

## Data usage

The content of this form will be displayed publicly on the item detail page. By publishing your item, you are certifying that these disclosures reflect the most up-to-date content of your privacy policy.

### What user data does the extension collect? (none)

[] Personally identifiable information
For example: name, address, email address, age, or identification number

[] Health information
For example: heart rate data, medical history, symptoms, diagnoses, or procedures

[] Financial and payment information
For example: transactions, credit card numbers, credit ratings, financial statements, or payment history

[] Authentication information
For example: passwords, credentials, security question, or personal identification number (PIN)

[] Personal communications
For example: emails, texts, or chat messages

[] Location
For example: region, IP address, GPS coordinates, or information about things near the user's device

[] Web history
The list of web pages a user has visited, as well as associated data such as page title and time of visit

[] User activity
For example: network monitoring, clicks, mouse position, scroll, or keystroke logging

[] Website content
For example: text, images, sounds, videos, or hyperlinks

### I certify that the following disclosures are true:

[x] I do not sell or transfer user data to third parties, outside of the approved use cases
[x] I do not use or transfer user data for purposes that are unrelated to my item's single purpose
[x] I do not use or transfer user data to determine creditworthiness or for lending purposes

You must certify all three disclosures to comply with our Developer Program Policies

## Privacy policy

The extension does not collect user data; the policy is provided anyway.

### Privacy policy URL

```
https://github.com/koedame/webextension-nanokvm-capture/blob/main/docs/PRIVACY_POLICY.md
```
