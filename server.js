const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) =>
{
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  next();
});

var cardList = 
[
  'Roy Campanella', 'Paul Molitor', 'Tony Gwynn', 'Dennis Eckersley',
  'Reggie Jackson', 'Gaylord Perry', 'Buck Leonard', 'Rollie Fingers',
  'Charlie Gehringer', 'Wade Boggs', 'Carl Hubbell', 'Dave Winfield',
  'Jackie Robinson', 'Ken Griffey, Jr.', 'Mickey Mantle', 'Babe Ruth',
  'Willie Mays', 'Hank Aaron', 'Ted Williams', 'Nolan Ryan'
];

app.post('/api/login', async (req, res, next) =>
{
  var error = '';
  const { login, password } = req.body;
  var id = -1;
  var fn = '';
  var ln = '';
  if( login.toLowerCase() == 'rickl' && password == 'COP4331' )
  {
    id = 1;
    fn = 'Rick';
    ln = 'Leinecker';
  }
  else
  {
    error = 'Invalid user name/password';
  }
  var ret = { id:id, firstName:fn, lastName:ln, error:error };
  res.status(200).json(ret);
});

app.post('/api/addcard', async (req, res, next) =>
{
  var error = '';
  const { userId, card } = req.body;
  cardList.push(card);
  var ret = { error:error };
  res.status(200).json(ret);
});

app.post('/api/searchcards', async (req, res, next) =>
{
  var error = '';
  const { userId, search } = req.body;
  var _search = search.toLowerCase().trim();
  var _ret = [];
  for( var i=0; i<cardList.length; i++ )
  {
    var lowerFromList = cardList[i].toLocaleLowerCase();
    if( lowerFromList.indexOf( _search ) >= 0 )
    {
      _ret.push( cardList[i] );
    }
  }
  var ret = {results:_ret, error:''};
  res.status(200).json(ret);
});

app.listen(5000);