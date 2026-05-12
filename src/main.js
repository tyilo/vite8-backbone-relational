import * as Backbone from "backbone";
import "backbone-relational";

// Uncaught TypeError: can't access property "extend", Mo.RelationalModel is undefined
Backbone.RelationalModel.extend({});

alert("Success!");
