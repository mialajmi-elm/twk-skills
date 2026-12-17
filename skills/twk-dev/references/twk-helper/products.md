# Integrations with TWK products

Choose the requested action explicitly. Card posting, adding a document, updating an existing document and selecting a wallet item have different outcomes. Do not retry a failed update by creating another item.

[addDocument](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.addDocument%28%29) uses `TWK.addDocument(documentName, documentContent, referenceNumber, categoryId)`. Check accepted categories, file constraints and authorization for this service. The sample uses a filename with extension and Base64 content without the data URL prefix. Expect possible navigation to the user's Documents tab on success.

Preserve the operation reference before handoff. If the host loses the response, reconcile the existing item before offering a repeat action. For calendar edits, confirm the event identity and intended change. Use synthetic documents in tests and exclude file contents from logs.

Verified 2026-12-17 against [Product integrations](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/).
