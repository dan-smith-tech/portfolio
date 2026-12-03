+++
title = "Advanced OCR"
description = "A PyTorch-based OCR and content-extraction system (Denote) for unstructured, noisy images where traditional methods fail."
weight = 2

[extra]
stack = ["Python", "PyTorch"]
+++

Traditional OCR systems excel with structured, clean documents, but their accuracy diminishes significantly when dealing with unstructured text embedded in noisy images. To address this, I am developing a PyTorch-based OCR and document analysis system:

- A synthetic data generator producing randomised images with random text and noisy backgrounds for robust training
- A deep learning model for bespoke layout analysis — convolutional methods to identify text within an image, and a recurrent network for text extraction
- Few-shot learning for automated PDF layout detection, enabling end-to-end conversion from varied document formats to structured Markdown-like output

Originally inspired by the need to standardise and organise university lecture notes for more efficient study workflows.
