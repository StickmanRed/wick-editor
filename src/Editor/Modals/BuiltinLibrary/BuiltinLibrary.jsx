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
import TabbedInterface from "Editor/Util/TabbedInterface/TabbedInterface";
import ActionButton from "Editor/Util/ActionButton/ActionButton";
import AudioPlayer from "Editor/Util/AudioPlayer/AudioPlayer";

import wickobjects from "./wickobjects.js";
import sounds from "./sounds.js";

import styles from "./_builtinlibrary.module.scss";

const ROOT_ASSET_PATH = import.meta.env.BASE_URL + "builtinlibrary/";

export default function BuiltinLibrary(props) {
  // Fetch file, add to builtinPreviews
  const importForPreview = (asset, callback) => {
    var path = ROOT_ASSET_PATH + asset.file;

    fetch(path)
      .then((response) => response.blob())
      .then((blob) => {
        blob.lastModifiedDate = new Date();
        blob.name = asset.file.split("/").pop();

        props.addFileToBuiltinPreviews(asset.file, blob);

        callback && callback(blob);
      })
      .catch((error) => {
        console.error(
          "Error while importing builtin asset (" + asset.name + "," + asset.file + "): "
        );
        console.log(error);
      });
  };

  // Fetch file to builtinPreviews if necessary, then load into Asset Library
  const createWickAsset = (asset) => {
    if (!props.builtinPreviews[asset.file]) {
      importForPreview(asset, (blob) => {
        props.importFileAsAsset(blob);
      });
    } else {
      props.importFileAsAsset(props.builtinPreviews[asset.file].blob);
    }
  };

  return (
    <Modal.Base className={styles.Modal} open={props.open} toggle={props.toggle}>
      <Modal.CloseButton toggle={props.toggle} />
      <Modal.Container>
        <div className={styles.Title}>Builtin Library (Beta)</div>
        <TabbedInterface tabNames={["Clips", "Sounds"]}>
          <div className={styles.AssetGrid}>
            {wickobjects.assets.map((asset) => (
              <ImagePreviewAsset
                key={asset.file}
                asset={asset}
                isInLibrary={props.isAssetInLibrary(asset.file.split("/").pop())}
                addToLibrary={() => createWickAsset(asset)}
              />
            ))}
          </div>
          <div className={styles.AssetGrid}>
            {sounds.assets.map((asset) => (
              <SoundAsset
                key={asset.file}
                asset={asset}
                isInLibrary={props.isAssetInLibrary(asset.file.split("/").pop())}
                addToLibrary={() => createWickAsset(asset)}
                builtinPreviews={props.builtinPreviews}
                importForPreview={() => importForPreview(asset, () => {})}
              />
            ))}
          </div>
        </TabbedInterface>
      </Modal.Container>
    </Modal.Base>
  );
}

function ImagePreviewAsset({ asset, isInLibrary, addToLibrary }) {
  return (
    <BuiltinAsset assetName={asset.name} isInLibrary={isInLibrary} addToLibrary={addToLibrary}>
      <div className={styles.AssetIconContainer}>
        <img
          className={styles.AssetIcon}
          src={ROOT_ASSET_PATH + asset.icon}
          alt="Builtin Asset Icon"
        />
      </div>
    </BuiltinAsset>
  );
}

function SoundAsset({ asset, isInLibrary, addToLibrary, builtinPreviews, importForPreview }) {
  let src = undefined;
  if (builtinPreviews[asset.file]) {
    src = builtinPreviews[asset.file].src;
  }

  return (
    <BuiltinAsset assetName={asset.name} isInLibrary={isInLibrary} addToLibrary={addToLibrary}>
      <div className={styles.AudioPreview}>
        <AudioPlayer src={src} loadSrc={importForPreview} />
      </div>
    </BuiltinAsset>
  );
}

function BuiltinAsset({ children, assetName, isInLibrary, addToLibrary }) {
  return (
    <div className={styles.Asset}>
      <div className={styles.AssetName}>{assetName}</div>
      {children}
      <ActionButton
        className={styles.AddAssetButton}
        action={isInLibrary ? () => {} : addToLibrary}
        text={isInLibrary ? "Already Added" : "Add as Asset"}
        color={isInLibrary ? "gray" : undefined}
      />
    </div>
  );
}
