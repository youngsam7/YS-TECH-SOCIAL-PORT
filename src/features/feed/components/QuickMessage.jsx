import { ImagePlus, Paperclip, Lock } from 'lucide-react';
import ProfileImage from '../../../assets/profile_image.jpg';
import TruncatedText from '../../../components/ui/TruncatedText.jsx';

/** Opens the private-message composer; this shortcut never publishes a post. */
export default function QuickMessage({ onOpen }) {
  return (
    <section className="feed-quick-message panel" aria-label="Send a private message">
      <img className="feed-quick-message__avatar" src={ProfileImage} alt="" />
      <div className="feed-quick-message__content">
        <button className="feed-quick-message__input" type="button" onClick={onOpen}>
          <TruncatedText lines={1}>Send YS Tech a message...</TruncatedText>
          <span className="feed-quick-message__tools" aria-hidden="true">
            <ImagePlus size={17} /><Paperclip size={17} /><Lock size={16} />
          </span>
        </button>
        <p className="feed-quick-message__privacy"><Lock size={12} /> Private message - no account needed, nothing is posted publicly.</p>
      </div>
    </section>
  );
}
