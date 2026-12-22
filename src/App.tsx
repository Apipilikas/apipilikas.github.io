import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './AppStyles.scss';
import Header from './components/Header';
import { pages } from './pages/config';
import Footer from './components/Footer';
import Head from './components/Head';
import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import { useLoading } from './contexts';
import { useTranslation } from './contexts';
import { usePageLocation } from './hooks';

function App() {

  const {location, page} = usePageLocation();
  const {getTranslation, isReady, language} = useTranslation();
  const {clearTasks} = useLoading(); 

  useEffect(() => {
    if (location && isReady) {
      document.title = `${getTranslation("fullName")} | ${getPageCaption()}`;
    }
  }, [location, isReady, language]);

  useEffect(() => {
    if (location) {
      clearTasks();
    }
  }, [location.pathname]);

  const getPageCaption = () => {
    let caption = "";
    const captionKey = page?.translationKey;

    if (captionKey != null) {
      caption = getTranslation(captionKey);
    }

    return caption;
  }

  const renderedRoutes = pages.map(page => <Route path={page.to} element={page.element}/>)

  return (
  <>
      <Head/>
      <Header/>
      <Loader/>
      <Routes>
        {renderedRoutes}
      </Routes>
      <Footer/>
  </>
  );
}

export default App;
