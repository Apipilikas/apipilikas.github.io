import React, { useEffect, useState } from "react";
import TextButton from "../../components/TextButton";
import { useLoading, useTranslation } from "../../contexts";
import './ResumePreviewStyles.scss';

export function ResumePreview() {
    
    const {language, changeLanguage} = useTranslation();
    const {setPageReady} = useLoading();
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        setPageReady();
    }, [])

    return (
        <div id="resume-preview-section" style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#2b2b2b" }}>
        <div
            style={{
            padding: "10px 16px",
            background: "#1e1e1e",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderBottom: "1px solid #333",
            }}
        >
            <strong>Resume Live Preview</strong>
            <TextButton caption="English" onClick={() => changeLanguage("en")} disabled={language.id === "en"}/>
            <TextButton caption="Greek" onClick={() => changeLanguage("gr")} disabled={language.id === "gr"}/>
            <TextButton caption="Refresh Frame" onClick={() => setReloadKey((k) => k + 1)}/>
        </div>

        <iframe
            key={`${language.id}-${reloadKey}`}
            title="Resume Preview"
            src={`resumes/preview_${language.id}.html`}
            style={{ flex: 1, border: "none", width: "100%", background: "#fff" }}
        />
        </div>
    );
}