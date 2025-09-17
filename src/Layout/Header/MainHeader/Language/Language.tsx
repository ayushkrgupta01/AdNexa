import { useState, useEffect} from "react";
import {Col} from 'reactstrap'
import { LI } from "../../../../AbstractElements";
import { languageData } from "../../../../Data/Layout/LanguageData";
import { LanguageDataType } from "../../../../Type/Layout/Header";
declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any; // Declare google as any since it's dynamically loaded
  }
}

  const Language = () => {
    // const [open, setOpen] = useState(false);
    // const [lang,setLang] = useState("EN")
    // const { i18n } = useTranslation();
    // const changeLanguage = (lng:LanguageDataType) => {
    //   setLang(lng.languageParameter)
    //   i18n.changeLanguage(lng.languageParameter);
    //   setOpen(false);
    // };
    // const LanguageSelection = (open: boolean) => {
    //   if (open) {
    //     setOpen(!open);
    //   } else {
    //     setOpen(!open);
    //   }
    // };

    // useEffect(() => {
    //   // Load Google Translate script dynamically
    //   const addGoogleTranslateScript = () => {
    //     const script = document.createElement("script");
    //     script.type = "text/javascript";
    //     script.defer  = true;
    //     script.src =
    //       "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    //     document.body.appendChild(script);
    //   };
  
    //   // Initialize the Google Translate Element
    //   window.googleTranslateElementInit = () => {
    //     new window.google.translate.TranslateElement(
    //       { pageLanguage: "en",
    //         includedLanguages: 'en,hi,es,de,ja,fr,ar,zh-CN,ml,mr,kn,gu,bn,ta,te,ur,th',
    //        }, // You can change 'ar' to any language code
    //       "google_translate_element"
    //     );
    //   };
  
    //   addGoogleTranslateScript();
    // }, []); // Empty dependency array means this effect runs once on mount
  

  return (
    <LI className="language-nav">
      {/* <div className={`translate_wrapper ${open ? "active" : ""}`}>
        <div className="current_lang">
          <div className="lang" onClick={() => LanguageSelection(open)}>
            <span className="lang-txt">{lang}</span>
          </div>
        </div>
        <div className={`more_lang ${open ? "active" : ""}`}>
          {languageData.map((data,index)=>(
            <div className="lang selected" key={index} onClick={() => changeLanguage(data)}>
              <i className={`flag-icon fi fi-${data.languageIconClassName}`}></i>
              <span className="lang-txt ms-1">
                {data.languageName}
                {data.subTitle && <span> ({data.subTitle})</span>}
              </span>
            </div>
          ))}
        </div>
      </div> */}
     
      <div  id="google_translate_element">
      </div>
    </LI>
  );
};

export default Language;
