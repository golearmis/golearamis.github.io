import { site } from '../content/site'
import { strings, type Lang } from '../i18n/strings'
import {
  FlowerMark,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './icons'
import {
  getLocalPhone,
  getWhatsAppDirectUrl,
  getWhatsAppNumber,
} from '../services/contentRepository'

interface Props {
  lang: Lang
}

export function Footer({ lang }: Props) {
  const whatsappNumber = getWhatsAppNumber()
  const whatsappDirect = getWhatsAppDirectUrl()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#top">
              <span className="brand-mark">
                <FlowerMark />
              </span>
              <span className="brand-name">{site.name[lang]}</span>
            </a>
            <p className="footer-note">
              {site.branch[lang]} — {site.slogan[lang]}
            </p>
            <p className="footer-note">{strings.footerPhotoNote[lang]}</p>
          </div>
          <div className="footer-links">
            <a href="#about">{strings.navAbout[lang]}</a>
            <a href="#gallery">{strings.navGallery[lang]}</a>
            <a href="#location">{strings.navLocation[lang]}</a>
            <a href="#contact">
              <MapPinIcon style={{ width: 16, verticalAlign: 'middle' }} />{' '}
              {site.address[lang]}
            </a>
            {whatsappNumber && (
              <a href={`tel:+${whatsappNumber}`} dir="ltr">
                <PhoneIcon style={{ width: 16, verticalAlign: 'middle' }} />{' '}
                {getLocalPhone()}
              </a>
            )}
            {whatsappDirect && (
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon style={{ width: 16, verticalAlign: 'middle' }} />{' '}
                {strings.whatsappLabel[lang]}
              </a>
            )}
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon style={{ width: 16, verticalAlign: 'middle' }} />{' '}
              {site.instagram.handle}
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name[lang]} —{' '}
            {strings.rights[lang]}
          </span>
          <span>{site.city[lang]}</span>
        </div>
      </div>
    </footer>
  )
}
