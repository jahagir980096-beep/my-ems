import './index.css';
import { registerSW } from 'virtual:pwa-register';
import { installMarksheetPdfGlobal } from './marksheetPdf';
import { installCr80PdfGlobal } from './cr80Pdf';

installMarksheetPdfGlobal();
installCr80PdfGlobal();

if (
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  (window.location.protocol === 'http:' || window.location.protocol === 'https:')
) {
  registerSW({
    immediate: true,
    onOfflineReady() {
      (window as unknown as { __MY_EMS_OFFLINE_READY__?: boolean }).__MY_EMS_OFFLINE_READY__ = true;
      window.dispatchEvent(new CustomEvent('my-ems-offline-ready'));
    },
  });
}
