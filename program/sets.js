let bands=new Set();
bands.add("journey");
bands.add("reo speedwagon");
bands.add("styd");
bands.add("foreigner");
bands.add("doobie brothers");
bands.add("the cure");
bands.delete("styd");

console.log(bands);

if(bands.has("journey"))
{
    console.log("journe is included in set.")
}

if(bands.has("van halen"))
{
    console.log("van halen is included in set.")
}
else
{
    console.log("no van halen is included in set.")
}

for(const band of bands)
{
    console.log(band);
}