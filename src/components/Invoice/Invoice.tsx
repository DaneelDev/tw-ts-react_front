import html2pdf from 'html2pdf.js';
import { useRef } from 'react';
import './InvoicePDFPrint.css'; // Подключить обычный CSS


interface Html2PdfOptions {
  margin?: number | [number, number] | [number, number, number, number];
  filename?: string;
  image?: {
    type?: 'jpeg' | 'png' | 'webp';
    quality?: number;
  };
  html2canvas?: {
    scale?: number;
    useCORS?: boolean;
  };
  jsPDF?: {
    unit?: 'mm' | 'cm' | 'in' | 'px';
    format?: 'a3' | 'a4' | 'a5' | 'letter' | 'legal';
    orientation?: 'portrait' | 'landscape';
  };
}

const InvoicePDF = () => {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = () => {
    if (!invoiceRef.current) return;

    const imgType: 'jpeg' | 'png' | 'webp' = 'jpeg';
    const options: Html2PdfOptions = {
      margin: 10,
      filename: 'invoice-INV-001.pdf',
      image: {
        type: imgType,
        quality: 0.98,
      },
      html2canvas: {
        scale: 1.5,
        useCORS: false,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
      },
    };

    html2pdf()
      .set(options)
      .from(invoiceRef.current)
      .save()
      .catch((error: Error) => {
        alert(`Ошибка при генерации PDF: ${error.message}`);
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Кнопка скачивания */}
        <div className="flex justify-end mb-6">
          <button
            onClick={handleDownloadPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
          >
            {/* ... SVG ... */}
            Скачать PDF
          </button>
        </div>
        {/* PDF-контейнер */}
        <div ref={invoiceRef} className="invoice-pdf">
          <div className="invoice-header">
            <div>
              <h1 className="invoice-title">Счёт</h1>
              <p className="invoice-id">№ INV-001</p>
            </div>
            <div className="invoice-dates">
              <p>Дата: 2024-01-15</p>
              <p className="invoice-due">Срок оплаты: 2024-02-15</p>
            </div>
          </div>
          {/* Отправитель и Получатель */}
          <div className="invoice-parties">
            <div>
              <h2>От:</h2>
              <p>ООО "Пример"</p>
              <p>г. Москва, ул. Примерная, д. 1</p>
              <p>ИНН: 1234567890</p>
            </div>
            <div>
              <h2>Кому:</h2>
              <p>Иванов Иван Иванович</p>
              <p>г. Санкт‑Петербург, ул. Ленина, д. 25</p>
              <p>Email: ivan@example.com</p>
            </div>
          </div>
          {/* Таблица товаров */}
          <div className="invoice-table">
            <table>
              <thead>
                <tr>
                  <th>Описание</th>
                  <th>Кол-во</th>
                  <th>Цена за ед.</th>
                  <th>Сумма</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Веб‑разработка</td>
                  <td>40</td>
                  <td>1 500 руб.</td>
                  <td>60 000 руб.</td>
                </tr>
                <tr>
                  <td>Дизайн интерфейса</td>
                  <td>20</td>
                  <td>2 000 руб.</td>
                  <td>40 000 руб.</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Итоги */}
          <div className="invoice-total">
            <div>
              <span>Subtotal:</span>
              <span>100 000 руб.</span>
            </div>
            <div>
              <span>НДС (20%):</span>
              <span>20 000 руб.</span>
            </div>
            <div className="invoice-total-final">
              <span>Итого:</span>
              <span>120 000 руб.</span>
            </div>
          </div>
          <div className="invoice-notes">
            <h3>Примечания:</h3>
            <p>
              Оплата должна быть произведена в течение 30 дней с даты выставления счёта.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePDF;