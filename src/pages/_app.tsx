import { AppProps } from 'next/app';
import '../styles/globals.css';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { useStore } from '../redux/store';

function MyApp({ Component, pageProps }: AppProps) {
  const store = useStore(pageProps.initialReduxState);

  useEffect(() => {
    // This is where we can add any global side effects or analytics
  }, []);

  return (
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
  );
}

export default MyApp;