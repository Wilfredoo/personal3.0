import { useState, useEffect } from 'react';
import { Eye, EyeOff, Download } from 'lucide-react';
import sketch from '../../assets/images/healing_sketch_maja_ola.jpg';
import scriptVersion from './scriptVersion';
import {
  Page,
  Sheet,
  Header,
  Eyebrow,
  Title,
  Subtitle,
  Meta,
  Figure,
  Sketch,
  Caption,
  Synopsis,
  Status,
  StatusItem,
  Footer,
  Label,
  Tags,
  Tag,
  Contact,
  ContactName,
  ContactEmail,
  ScriptBox,
  ScriptTitle,
  ScriptNote,
  ScriptVersion,
  Updated,
  ScriptForm,
  PasswordWrapper,
  PasswordInput,
  ToggleButton,
  DownloadButton,
  SampleButton,
  SampleText,
  SampleHint,
  FullScriptLabel,
  ErrorMessage,
  Copyright
} from './Styles';

const CORRECT_PASSWORD = 'healing2026';
const LAST_UPDATED = 'January 2, 2027';
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@400;600&display=swap';

const openTo = [
  { label: 'Co-producer', primary: true },
  { label: 'Cinematographer', primary: true },
  { label: 'Script feedback', primary: true },
  { label: 'Funding' },
  { label: 'Residency' }
];

export default function HealingIsForgetting() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  // White background and fonts for this page
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#ffffff';

    if (!document.querySelector(`link[href="${FONTS_URL}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = FONTS_URL;
      document.head.appendChild(link);
    }

    return () => { document.body.style.backgroundColor = prev; };
  }, []);

  const handleDownload = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== CORRECT_PASSWORD) {
      setError('Incorrect password. Please try again.');
      setPassword('');
      return;
    }

// AFTER
    setIsDownloading(true);
    try {
      const link = document.createElement('a');
      link.href = '/Healing_is_forgetting_v6.pdf';
      link.download = 'Healing_is_forgetting_v6.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (_) {
      setError('Something went wrong downloading the PDF. Please try again.');
    }
    setIsDownloading(false);
    };

  return (
    <Page>
      <Sheet>
        <Header>
          <div>
            <Eyebrow>Short film — Berlin, 2027</Eyebrow>
            <Title>Healing is Forgetting</Title>
            <Subtitle>Heilung ist Vergessen</Subtitle>
          </div>
          <Meta>
            approx. 15 min · Fiction / <span style={{ whiteSpace: 'nowrap' }}>Late 2030s</span> · German / English
            <Updated>Last updated: {LAST_UPDATED}</Updated>
          </Meta>
        </Header>

        <Figure>
          <Sketch src={sketch} alt="Pencil sketch of U-Bahn commuters wearing visors, with Sophie knitting in the middle" />
          <Caption>Sketch by Maja Ola</Caption>
        </Figure>

        <Synopsis>
          Sophie works in Documentation, informally known as Recordkeeping, at <em>Healing is Forgetting</em>,
          the leading Neuro-Emotional Editing company in the EU. Its name has become not just a popular brand
          but a new paradigm: that erasing painful memories is a form of care. Her job is to archive people's
          memories before they permanently forget. A new law ends the archive requirement and makes her job
          obsolete. Her boyfriend Eric is about to leave on a risky mission, serving ideals and an industry she
          is conflicted about. His birthday and goodbye party may be their last night together: a room full of
          ropes, friends, laughter, discussion, and then a reality split, as two versions of the same night run
          in parallel. In one, a warm, sensual, unhurried night ends with Eric leaving the next morning, as
          planned. In the other, an argument surfaces things they had never said to each other, and Eric
          decides to stay. One is a real, painful memory, and it is deleted. The other is improved, wished for
          and kept.
        </Synopsis>

        <Status>
          <StatusItem>Complete draft <span>— Version {scriptVersion.version.replace(/^v/, '')}, {scriptVersion.date} (revisions ongoing)</span></StatusItem>
          <StatusItem>Funding applied <span>— Kuratorium junger deutscher Film (pending)</span></StatusItem>
          <StatusItem>Special Mention <span>— Interfilm Berlin 2023</span></StatusItem>
        </Status>

        <Footer>
          <div>
            <Label>Open to</Label>
            <Tags>
              {openTo.map(({ label, primary }) => (
                <Tag key={label} $primary={primary}>{label}</Tag>
              ))}
            </Tags>
          </div>
          <Contact>
            <ContactName>Wilfredo Casas</ContactName>
            <ContactEmail href="mailto:inbox@wilfredocasas.com">inbox@wilfredocasas.com</ContactEmail>
          </Contact>
        </Footer>

        <ScriptBox>
          <ScriptTitle>Read the script</ScriptTitle>
          <ScriptVersion>Current version: {scriptVersion.version} — {scriptVersion.date}</ScriptVersion>
          <SampleButton
            href="/Healing_is_forgetting_v6_sample.pdf"
            download="Healing_is_forgetting_v6_sample.pdf"
          >
            <Download size={20} />
            <SampleText>
              Download the first pages
              <SampleHint>Title page + first 3 pages · no password needed</SampleHint>
            </SampleText>
          </SampleButton>

          <FullScriptLabel>Full script</FullScriptLabel>
          <ScriptNote>
            The script is password-protected. Email{' '}
            <a href="mailto:inbox@wilfredocasas.com">inbox@wilfredocasas.com</a> to request access.
          </ScriptNote>
          <ScriptForm onSubmit={handleDownload}>
            <PasswordWrapper>
              <PasswordInput
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                aria-label="Script password"
                required
              />
              <ToggleButton
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </ToggleButton>
            </PasswordWrapper>
            <DownloadButton type="submit" disabled={isDownloading}>
              <Download size={16} />
              {isDownloading ? 'Preparing…' : 'Download full script'}
            </DownloadButton>
          </ScriptForm>
          {error && <ErrorMessage>{error}</ErrorMessage>}
        </ScriptBox>

        <Copyright>© 2026 Wilfredo Casas. All rights reserved.</Copyright>
      </Sheet>
    </Page>
  );
}
