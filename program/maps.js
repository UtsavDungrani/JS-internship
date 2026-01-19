let team=new Map(
    [
        ["pitcher","Ron Guidey"],
        ["catcher","Rick Cerone"],
        ["centerfield","Dave Winfield"],
        ["leftfield","Reggie Jackson"],
        ["shortstop","Buck Dent"]
    ]
)
team.set("thirdbase","Graid Nettles");
console.log(team);

document.getElementById("output").innerHTML=team.get("shortstop");

for(const [key,value] of team)
{
    console.log("Position: "+key);
    console.log("Player: "+value)
}