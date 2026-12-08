import '../css/page.css';
import '../css/style.css';
import '../css/bar.css';
import Header from './Header';
import PDFButton from '../pdf/pdfButton';

// The frame every resume shares: the page, the paper and the header.
// Whatever you put inside <Resume>...</Resume> goes under the header.
function Resume({ children }) {
  return (
    <div class="main">
      <PDFButton/>
      <div class="page">
        <div class="page-width-controller">
          <div class="page-ratio"></div>
          <div class="page-content-container">
            <div id="pdfSource">
              <div class="page-padding">
                <div>
                  <div className="header-container">
                    <Header />
                  </div>
                  {children}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;
