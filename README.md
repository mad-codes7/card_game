# BLUFF — Private Club
Real-player online Bluff for 2–8 friends. One to four standard decks. No bots or wagers.
## Run
Node 20+. Run npm install, then npm start. Open http://localhost:3000 in two browser windows (separate sessions), create a room and share the code. For remote friends deploy the Node server to a public HTTPS host. 
## Rules
Choose any rank A through K for each play. A player may pass if there is a previous play to respond to; after every other player passes, the last player leads again and the pile stays on the table. The final play wins if accepted or everyone passes. On your turn place 1 to 4 cards per deck, claiming your chosen rank, or challenge the previous play. If any challenged card differs from its claim, the previous player collects the entire pile; otherwise the challenger collects it. The collector leads next. A player with no cards wins once their last play survives a challenge or the next player accepts it by playing. Hands are private and moves validated on the server.
## Scope
First playable prototype: procedural stylized 3D avatars, animated card throws, invite links, private rooms, reconnection while the server is alive, rematches. Single-process in-memory rooms; no persistent accounts, voice, public matchmaking, skeletal animation or production load testing yet.
