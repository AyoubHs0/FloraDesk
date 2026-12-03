import { afficherform } from "./ui.js";
import { getdata , numberAfficher } from "./kpi.js";
import { afficherplanet } from "./inventory.js";
import { filtercart } from "./filters.js";
import { event } from "./weather.js";

afficherform()
  let data = await getdata()
  let plants = data.plants
afficherplanet(plants)
numberAfficher(plants)
filtercart(plants)
event()

