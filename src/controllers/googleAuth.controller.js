import { OAuth2Client } from "google-auth-library";

const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const CLIENT_REDIRECT_URI = process.env.CLIENT_REDIRECT_URI;

const client = new OAuth2Client({
  clientId: CLIENT_ID,
  clientSecret: CLIENT_SECRET,
  redirectUri: CLIENT_REDIRECT_URI,
});

// authorization_code folw need  the client_id and client_secret redirect url
export const genrateGoogleOathUrl = async (req, res) => {
  const url = await client.generateAuthUrl({
    // add option
  });
  res.rediect(url);
};

export const callbackUrl = async (req, res) => {
  const code = req.query.code;
  const payload = await client.verifyIdToken({
    idToken: code,
    audience: CLIENT_ID, // check is valid audience client id
  });

  console.log(payload);

  res.json(payload);
};


export const oneTapLogin =async(req,res) => {
  
}



