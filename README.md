
  # BySoban

  This is a code bundle for BySoban. The original project is available at https://www.figma.com/design/keSWurQFEXOZ586NeHuc4D/BySoban.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  

  ## Contact form

  The form posts to `api/contact.js`, a Vercel Function that passes messages on to Discord.
  Set `DISCORD_WEBHOOK_URL` in the Vercel project (Settings, Environment Variables). Without it the form shows an error and nothing is sent.

  Run `npm test` to check the function. The tests never contact Discord.
