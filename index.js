const grammar = `
  Expression = (!ScriptTag .)* expr:(ScriptTag .* ScriptClose*)+ {return expr.toString();}
  AlphaString = [_A-Za-z0-9]+
  WhiteSpace = [ \\t\\r\\n]+
  OpenTag = "<" / ("%3" [Cc])
  CloseTag = ">" / ("%3" [Ee])
  Closing = WhiteSpace? ("/" / "%2" [Ff])
  Quote = ["'] / "%22" / "%27"
  Equal = "=" / ("%3" [Aa])
  AttributeValue = (AlphaString [%.:@/+_-]*)+
  TagAttribute = WhiteSpace AlphaString (WhiteSpace? Equal WhiteSpace? Quote WhiteSpace? AttributeValue WhiteSpace? Quote)?
  Script = [Ss][Cc][Rr][Ii][Pp][Tt]
  ScriptTag = OpenTag Script TagAttribute* Closing? WhiteSpace? CloseTag
  ScriptClose = OpenTag Closing Script WhiteSpace? CloseTag
`;

const input = `
  <script>//JavaScript payload here</script>
  %3CScRiPt    %3E//JavaScript payload here%3c/sCrIpT%3E
  %3cscript async type='text/javascript' src="http://www.evil.com"%3e%3C%2Fscript%3E
  <script    src =    "http://www.evil.com" />
`;

const peggy = require("peggy");
const parser = peggy.generate(grammar);

try {
  const result = parser.parse(input);
  console.log("XSS Expression: ", result);
} catch (e) {
  console.error(e.message);
}
