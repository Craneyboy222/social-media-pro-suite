import cors from 'cors';

const corsOptions = {
  origin: 'https://yourdomain.com', // replace with your domain
  optionsSuccessStatus: 200,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  preflightContinue: false,
};

export default cors(corsOptions);
