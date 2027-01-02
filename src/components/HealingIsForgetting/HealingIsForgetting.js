import { useState, useEffect } from 'react';
import { Eye, EyeOff, Download, Mail, X } from 'lucide-react';
import sketch from '../../assets/images/healing_sketch_maja_ola.jpg';
import scriptVersion from './scriptVersion';
import pageMeta from './pageMeta.json';
import {
  Page,
  Sheet,
  Header,
  Eyebrow,
  Title,
  Subtitle,
  Meta,
  MetaRow,
  MetaLabel,
  MetaValue,
  Updated,
  JumpLink,
  SketchButton,
  Lightbox,
  LightboxImage,
  LightboxClose,
  ContactRole,
  Figure,
  Sketch,
  Caption,
  Logline,
  LookingFor,
  Synopsis,
  Status,
  StatusItem,
  StatusLabel,
  PreviousWork,
  Label,
  WorkList,
  WorkItem,
  Contact,
  ContactName,
  ContactEmail,
  ScriptBox,
  ScriptTitle,
  ScriptVersion,
  ScriptActions,
  SampleButton,
  SampleText,
  SampleHint,
  RequestButton,
  PasswordToggle,
  ScriptForm,
  PasswordWrapper,
  PasswordInput,
  ToggleButton,
  DownloadButton,
  ErrorMessage,
  Copyright
} from './Styles';

const CORRECT_PASSWORD = 'healing2026';
const LAST_UPDATED = 'January 2, 2027';
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;600&display=swap';

const REQUEST_MAILTO = `mailto:inbox@wilfredocasas.com?subject=${encodeURIComponent('Script request - Healing is Forgetting')}`;
const FOREWARNED_URL = 'https://www.youtube.com/watch?v=l9mCOTcxluI';

const previousWork = [
  { title: 'Forewarned', year: '2023', runtime: '7 min', url: FOREWARNED_URL, note: 'Special Mention, INTERFILM Berlin 2023' },
  { title: 'Anoche', year: '2026', url: 'https://www.youtube.com/watch?v=BjrMTEY5gMs' },
  { title: 'The Last Day in the Life of the Man Who Died', year: '2026', url: 'https://www.youtube.com/watch?v=KeXW96sXbbI' },
  { title: 'A perspective', year: '2025', url: 'https://www.youtube.com/watch?v=jf90w996Jq8' }
];

export default function HealingIsForgetting() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [isSketchOpen, setIsSketchOpen] = useState(false);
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

  // Close the enlarged sketch with Escape
  useEffect(() => {
    if (!isSketchOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setIsSketchOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isSketchOpen]);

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
            <MetaRow><MetaLabel>Runtime</MetaLabel><MetaValue>approx. 15 min</MetaValue></MetaRow>
            <MetaRow><MetaLabel>Format</MetaLabel><MetaValue>Sci-fi drama, set in the late 2030s</MetaValue></MetaRow>
            <MetaRow><MetaLabel>Language</MetaLabel><MetaValue>German / English</MetaValue></MetaRow>
            <Updated>
              Last updated: {LAST_UPDATED}
              <JumpLink href="#script">Read the script ↓</JumpLink>
            </Updated>
          </Meta>
        </Header>

        <Figure>
          <SketchButton type="button" onClick={() => setIsSketchOpen(true)} aria-label="Enlarge sketch">
            <Sketch src={sketch} alt="Pencil sketch of U-Bahn commuters wearing visors, with Sophie knitting in the middle" />
          </SketchButton>
          <Caption>Sketch by Maja Ola</Caption>
        </Figure>

        <Logline>{pageMeta.logline}</Logline>

        <LookingFor>
          <strong>Looking for:</strong> script feedback, a producer, a cinematographer, and introductions to funders or residencies.
        </LookingFor>

        <Synopsis>
          Sophie works in Documentation, informally known as Recordkeeping, at <em>Healing is Forgetting</em>,
          the leading Neuro-Emotional Editing company in the EU. Its name has become not just a popular brand
          but a new paradigm: that erasing painful memories is a form of care. Her job is to archive people's
          memories before they permanently forget. A new law ends the archive requirement and makes her job
          obsolete.
        </Synopsis>

        <Synopsis>
          Her boyfriend Eric is about to leave on a risky mission, serving ideals and an industry she
          is conflicted about. His birthday and goodbye party may be their last night together: a room full of
          ropes, friends, laughter, discussion, and then a reality split, as two versions of the same night run
          in parallel. In one, a warm, sensual, unhurried night ends with Eric leaving the next morning, as
          planned. In the other, an argument surfaces things they had never said to each other, and Eric
          decides to stay. One is a real, painful memory, and it is deleted. The other is improved, wished for
          and kept.
        </Synopsis>

        <Status>
          <StatusItem>
            <StatusLabel>Script</StatusLabel>
            Draft {scriptVersion.version}, {scriptVersion.date}
          </StatusItem>
          <StatusItem>
            <StatusLabel>Support</StatusLabel>
            Submitted to Kuratorium junger deutscher Film
          </StatusItem>
          <StatusItem>
            <StatusLabel>Special Mention</StatusLabel>
            <a href={FOREWARNED_URL} target="_blank" rel="noopener noreferrer">Forewarned</a> (2023), German Competition, INTERFILM Berlin 2023
          </StatusItem>
        </Status>

        <PreviousWork>
          <Label>Previous work</Label>
          <WorkList>
            {previousWork.map(({ title, year, runtime, url, note }) => (
              <WorkItem key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
                <span> ({[year, runtime].filter(Boolean).join(', ')})</span>
                {note && <span> — {note}</span>}
              </WorkItem>
            ))}
          </WorkList>
        </PreviousWork>

        <Contact>
          <ContactName>Wilfredo Casas</ContactName>
          <ContactRole>Writer / Director</ContactRole>
          <ContactEmail href="mailto:inbox@wilfredocasas.com">inbox@wilfredocasas.com</ContactEmail>
        </Contact>

        <ScriptBox id="script">
          <ScriptTitle>Read the script</ScriptTitle>
          <ScriptVersion>Current version: {scriptVersion.version} — {scriptVersion.date}</ScriptVersion>
          <ScriptActions>
            <SampleButton
              href="/Healing_is_forgetting_v6_sample.pdf"
              download="Healing_is_forgetting_v6_sample.pdf"
            >
              <Download size={20} />
              <SampleText>
                Download a sample
                <SampleHint>Title page + first 3 pages, no password needed</SampleHint>
              </SampleText>
            </SampleButton>
            <RequestButton href={REQUEST_MAILTO}>
              <Mail size={18} />
              Request the full script
            </RequestButton>
          </ScriptActions>

          <PasswordToggle
            type="button"
            onClick={() => setShowPasswordForm(!showPasswordForm)}
            aria-expanded={showPasswordForm}
            aria-controls="script-password-form"
          >
            I have a password
          </PasswordToggle>
          {showPasswordForm && (
            <ScriptForm id="script-password-form" onSubmit={handleDownload}>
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
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </ToggleButton>
              </PasswordWrapper>
              <DownloadButton type="submit" disabled={isDownloading}>
                <Download size={14} />
                {isDownloading ? 'Preparing…' : 'Download script'}
              </DownloadButton>
            </ScriptForm>
          )}
          {error && <ErrorMessage>{error}</ErrorMessage>}
        </ScriptBox>

        <Copyright>© {new Date().getFullYear()} Wilfredo Casas. All rights reserved.</Copyright>
      </Sheet>

      {isSketchOpen && (
        <Lightbox role="dialog" aria-modal="true" aria-label="Sketch by Maja Ola" onClick={() => setIsSketchOpen(false)}>
          <LightboxClose type="button" onClick={() => setIsSketchOpen(false)} aria-label="Close" autoFocus>
            <X size={22} />
          </LightboxClose>
          <LightboxImage src={sketch} alt="Pencil sketch of U-Bahn commuters wearing visors, with Sophie knitting in the middle" />
        </Lightbox>
      )}
    </Page>
  );
}
