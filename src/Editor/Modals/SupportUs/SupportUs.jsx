/*
 * Copyright 2020 WICKLETS LLC
 *
 * This file is part of Wick Editor.
 *
 * Wick Editor is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * Wick Editor is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with Wick Editor.  If not, see <https://www.gnu.org/licenses/>.
 */
import Modal from "Editor/Theme/Modal/Modal";

import flashy from "../../../resources/support-us-icons/flashy.png";
import patreonLogoWhite from "../../../resources/support-us-icons/patreon-logo-white.svg";
import githubLogoWhite from "../../../resources/support-us-icons/github-logo-white.svg";
import githubHeart from "../../../resources/support-us-icons/github-heart.svg";
import facebookIcon from "../../../resources/support-us-icons/facebook.svg";
import instagramIcon from "../../../resources/support-us-icons/instagram.svg";
import twitterIcon from "../../../resources/support-us-icons/twitter.svg";
import whiteHeart from "../../../resources/support-us-icons/white-heart.svg";

import styles from "./_supportus.module.scss";

export default function SupportUs(props) {
  const patreonProgress = 218;
  const patreonGoal = 1000;
  const githubProgress = 2;
  const githubGoal = 10;

  const renderContentDisplay = () => (
    <div className={props.isMobile ? styles.ContentRowMobile : styles.ContentRow}>
      <div className={styles.ContentCol}>
        <ColTitle imageSrc={patreonLogoWhite} imageAlt="white patreon logo" title="Patreon" />
        <ColContent
          topText="for individuals and creators"
          bottomText={"Goal: $" + patreonProgress + " / $" + patreonGoal + " per month"}
          progress={patreonProgress / patreonGoal}
          progressBarClassName={styles.PatreonProgress}
        />
        <ColButton
          className={styles.PatreonButton}
          link="https://www.patreon.com/WickEditor"
          imageSrc={patreonLogoWhite}
          imageAlt="white patreon logo"
          text="Become a Patron"
        />
      </div>
      <div className={styles.ContentCol}>
        <ColTitle imageSrc={githubLogoWhite} imageAlt="white github logo" title="Github Sponsors" />
        <ColContent
          topText="for businesses and developers"
          bottomText={"Goal: " + githubProgress + " of " + githubGoal + " sponsors found"}
          progress={githubProgress / githubGoal}
          progressBarClassName={styles.GithubProgress}
        />
        <ColButton
          className={styles.GithubButton}
          link="https://github.com/sponsors/Wicklets"
          imageSrc={githubHeart}
          imageAlt="pink heart"
          text="Sponsor"
        />
      </div>
    </div>
  );

  const renderFooterDisplay = () => (
    <>
      <p className={styles.FooterText}>
        Follow us and share your work with <p className={styles.Hashtag}>#MadeWithWickEditor</p>!
      </p>

      <div className={styles.SocialIcons}>
        <button
          className={styles.SocialIcon}
          onClick={function () {
            window.open("https://www.facebook.com/wickeditor/", "_blank");
          }}
        >
          <img className={styles.SocialImage} src={facebookIcon} alt="facebook logo"></img>
        </button>
        <button
          className={styles.SocialIcon}
          onClick={function () {
            window.open("https://www.instagram.com/wickeditor/", "_blank");
          }}
        >
          <img className={styles.SocialImage} src={instagramIcon} alt="instagram logo"></img>
        </button>
        <button
          className={styles.SocialIcon}
          onClick={function () {
            window.open("https://twitter.com/wickeditor", "_blank");
          }}
        >
          <img className={styles.SocialImage} src={twitterIcon} alt="twitter logo"></img>
        </button>
      </div>
    </>
  );

  function renderMobileContent() {
    return (
      <div className={styles.Body}>
        <div className={styles.TitleMobile}>
          <img className={styles.TitleIconMobile} alt="white heart icon" src={whiteHeart} />
          <p className={styles.TitleText}>Support Us!</p>
        </div>
        {renderContentDisplay()}
      </div>
    );
  }

  function renderDesktopContent() {
    return (
      <div className={styles.Body}>
        <div className={styles.Title}>
          <img className={styles.TitleIcon} alt="Wick Editor ghost flashy" src={flashy} />
          <p className={styles.TitleText}>Wick Editor is supported by you!</p>
        </div>
        <p className={styles.BenefitText}>Get Merch, get featured, and help Wick Editor Grow!</p>
        {renderContentDisplay()}
      </div>
    );
  }

  return (
    <Modal.Base
      className={props.isMobile ? styles.ModalMobile : styles.Modal}
      open={props.open}
      toggle={props.toggle}
    >
      <Modal.CloseButton toggle={props.toggle} />
      <Modal.Container>
        {props.isMobile ? renderMobileContent() : renderDesktopContent()}
        {renderFooterDisplay()}
      </Modal.Container>
    </Modal.Base>
  );
}

function ColTitle({ imageSrc, imageAlt, title }) {
  return (
    <div className={styles.ColTitle}>
      <img className={styles.ColTitleImage} src={imageSrc} alt={imageAlt}></img>
      <p className={styles.ColTitleText}>{title}</p>
    </div>
  );
}
function ColContent({ topText, bottomText, progress, progressBarClassName }) {
  return (
    <>
      <p className={styles.ColText}>{topText}</p>
      <div className={styles.ColProgressContainer}>
        <div className={progressBarClassName} style={{ width: progress * 100 + "%" }}></div>
      </div>
      <p className={styles.ColText}>{bottomText}</p>
    </>
  );
}
function ColButton({ className, link, imageSrc, imageAlt, text }) {
  return (
    <button
      className={className}
      onClick={function () {
        window.open(link, "_blank");
      }}
    >
      <img className={styles.ColButtonImage} src={imageSrc} alt={imageAlt}></img>
      <p className={styles.ColButtonText}>{text}</p>
    </button>
  );
}
