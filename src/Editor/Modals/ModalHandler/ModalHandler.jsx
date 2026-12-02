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
import MakeInteractive from "../MakeInteractive/MakeInteractive";
import AutosaveWarning from "../AutosaveWarning/AutosaveWarning";
import WelcomeMessage from "../WelcomeMessage/WelcomeMessage";
import MakeAnimated from "../MakeAnimated/MakeAnimated";
import ExportOptions from "../ExportOptions/ExportOptions";
import GeneralWarning from "../GeneralWarning/GeneralWarning";
import ExportMedia from "../ExportMedia/ExportMedia";
import SettingsModal from "../SettingsModal/SettingsModal";
import BuiltinLibrary from "../BuiltinLibrary/BuiltinLibrary";
import EditorInfo from "../EditorInfo/EditorInfo";
import OpenSourceNotices from "../OpenSourceNotices/OpenSourceNotices";
import MobileMenu from "../MobileMenu/MobileMenu";
import SavedProjects from "../SavedProjects/SavedProjects";
import SimpleProjectSettings from "../SimpleProjectSettings/SimpleProjectSettings";
import SupportUs from "../SupportUs/SupportUs";

export default function ModalHandler(props) {
  let isMobile = props.getRenderSize() === "small";
  return (
    <div>
      <MakeAnimated
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "MakeAnimated"}
        createClipFromSelection={props.createClipFromSelection}
      />
      <MakeInteractive
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "MakeInteractive"}
        createClipFromSelection={props.createClipFromSelection}
        createButtonFromSelection={props.createButtonFromSelection}
      />
      <AutosaveWarning
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "AutosaveWarning"}
        loadAutosavedProject={props.loadAutosavedProject}
        clearAutoSavedProject={props.clearAutoSavedProject}
      />
      <WelcomeMessage
        isMobile={isMobile}
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "WelcomeMessage"}
        editorVersion={props.editorVersion}
      />
      <ExportOptions
        isMobile={isMobile}
        openModal={props.openModal}
        closeActiveModal={props.closeActiveModal}
        queueModal={props.queueModal}
        toggle={props.closeActiveModal}
        exportProjectAsGif={props.exportProjectAsGif}
        exportProjectAsStandaloneZip={props.exportProjectAsStandaloneZip}
        exportProjectAsStandaloneHTML={props.exportProjectAsStandaloneHTML}
        exportProjectAsVideo={props.exportProjectAsVideo}
        exportProjectAsImageSequence={props.exportProjectAsImageSequence}
        exportProjectAsAudioTrack={props.exportProjectAsAudioTrack}
        exportProjectAsImageSVG={props.exportProjectAsImageSVG}
        open={props.activeModalName === "ExportOptions"}
        projectName={props.project.name}
        key={props.project.name}
        project={props.project}
      />
      <GeneralWarning
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "GeneralWarning"}
        info={props.warningModalInfo}
      />
      <ExportMedia
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        exportProjectAsVideo={props.exportProjectAsVideo}
        open={props.activeModalName === "ExportMedia"}
        renderProgress={props.renderProgress}
        renderType={props.renderType}
        renderStatusMessage={props.renderStatusMessage}
        project={props.project}
      />
      <SettingsModal
        isMobile={isMobile}
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "SettingsModal"}
        project={props.project}
        updateProjectSettings={props.updateProjectSettings}
        addCustomHotKeys={props.addCustomHotKeys}
        resetCustomHotKeys={props.resetCustomHotKeys}
        keyMap={props.keyMap}
        keyMapGroups={props.keyMapGroups}
        customHotKeys={props.customHotKeys}
        colorPickerType={props.colorPickerType}
        changeColorPickerType={props.changeColorPickerType}
        updateLastColors={props.updateLastColors}
        lastColorsUsed={props.lastColorsUsed}
        toast={props.toast}
        createCombinedHotKeyMap={props.createCombinedHotKeyMap}
        getToolSetting={props.getToolSetting}
        setToolSetting={props.setToolSetting}
        getToolSettingRestrictions={props.getToolSettingRestrictions}
      />
      <BuiltinLibrary
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "BuiltinLibrary"}
        project={props.project}
        importFileAsAsset={props.importFileAsAsset}
        builtinPreviews={props.builtinPreviews}
        addFileToBuiltinPreviews={props.addFileToBuiltinPreviews}
        isAssetInLibrary={props.isAssetInLibrary}
      />
      <EditorInfo
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "EditorInfo"}
        editorVersion={props.editorVersion}
      />
      <OpenSourceNotices
        isMobile={isMobile}
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "OpenSourceNotices"}
      />
      <MobileMenu
        openProjectFileDialog={props.openProjectFileDialog}
        openNewProjectConfirmation={props.openNewProjectConfirmation}
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "MobileMenuModal"}
      />
      <SavedProjects
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "SavedProjects"}
        localSavedFiles={props.localSavedFiles}
        loadLocalWickFile={props.loadLocalWickFile}
        deleteLocalWickFile={props.deleteLocalWickFile}
        reloadSavedWickFiles={props.reloadSavedWickFiles}
        openWarningModal={props.openWarningModal}
      />
      <SimpleProjectSettings
        updateProjectSettings={props.updateProjectSettings}
        project={props.project}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "SimpleProjectSettings"}
      />

      <SupportUs
        isMobile={isMobile}
        openModal={props.openModal}
        toggle={props.closeActiveModal}
        open={props.activeModalName === "SupportUs"}
      />
    </div>
  );
}
