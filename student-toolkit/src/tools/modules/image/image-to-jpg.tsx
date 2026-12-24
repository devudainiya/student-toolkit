import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const ImageToJpgPage: React.FC = () => {
  const tool = toolRegistry.getTool('image-to-jpg')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="png-to-jpg" defaultFormat="jpg" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'image-to-jpg',
    slug: 'image-to-jpg',
    name: 'Image to JPG Converter',
    shortDescription: 'Convert any image (PNG, WEBP, GIF, AVIF, BMP) to JPG in your browser. No upload, no sign-up.',
    longDescription:
      'Turn PNG, WEBP, GIF, AVIF or BMP pictures into standard JPG files that every phone, website and application form accepts. The conversion runs inside your browser, so your pictures are never uploaded. Choose the quality, convert many images at once and download them together as a ZIP.',
    category: 'image-tools',
    iconName: 'RefreshCw',
    version: '1.0.0',
    author: 'PadhakuKit Team',
    status: 'active',
    isPopular: true,
    badges: ['Any format to JPG'],
    estimatedTime: 'Instant',
    features: [
      'Converts PNG, WEBP, GIF, AVIF and BMP to JPG',
      'Adjustable JPG quality to control file size',
      'Batch conversion with ZIP download',
      'Transparent areas become white automatically',
      'Files stay on your device',
    ],
    howToSteps: [
      { step: 1, title: 'Add your images', text: 'Drag and drop pictures onto the box, or click Browse. You can add up to 20 at once.' },
      { step: 2, title: 'Pick the quality', text: 'Higher quality gives a sharper picture and a bigger file. 80% is a good balance for most uses.' },
      { step: 3, title: 'Download', text: 'Download each JPG, or all of them together as a ZIP file.' },
    ],
    tags: ['image to jpg', 'convert image to jpg', 'png to jpg', 'webp to jpg', 'jpeg converter'],
    seo: {
      title: 'Image to JPG Converter - Free, Private, No Upload',
      metaDescription: 'Convert PNG, WEBP, GIF, AVIF or BMP images to JPG online for free. Works in your browser, nothing is uploaded, batch conversion with ZIP download.',
      keywords: ['image to jpg', 'convert image to jpg', 'webp to jpg', 'png to jpeg', 'picture to jpg'],
      faqItems: [
        { question: 'Is my image uploaded to a server?', answer: 'No. The conversion happens in your browser, so your pictures never leave your device.' },
        { question: 'What happens to transparent backgrounds?', answer: 'JPG cannot store transparency, so transparent areas are filled with solid white.' },
        { question: 'Can I convert HEIC photos from an iPhone?', answer: 'Most browsers cannot open HEIC files directly. Change the camera format to "Most Compatible", or export the photo as JPG from the Photos app first.' },
      ],
    },
  },
  {},
  ImageToJpgPage
);
