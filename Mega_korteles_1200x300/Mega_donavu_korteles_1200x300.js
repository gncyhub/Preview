(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.Group_0 = function() {
	this.initialize(img.Group_0);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,184,46);


(lib.Image = function() {
	this.initialize(img.Image);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,791,216);


(lib.BG = function() {
	this.initialize(img.BG);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1200,300);


(lib.kortele = function() {
	this.initialize(img.kortele);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,545,387);


(lib.pagaliukas = function() {
	this.initialize(img.pagaliukas);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,49,50);


(lib.Snaige_1 = function() {
	this.initialize(img.Snaige_1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,32,32);


(lib.Snaige_2 = function() {
	this.initialize(img.Snaige_2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,10,10);


(lib.Snaige_3 = function() {
	this.initialize(img.Snaige_3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,14,12);


(lib.Snaige_4 = function() {
	this.initialize(img.Snaige_4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,10,8);


(lib.sniegas = function() {
	this.initialize(img.sniegas);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,439,220);


(lib.ZV1 = function() {
	this.initialize(img.ZV1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,61,39);


(lib.ZV2 = function() {
	this.initialize(img.ZV2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,35,29);


(lib.ZV3 = function() {
	this.initialize(img.ZV3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,46,34);


(lib.ZV4 = function() {
	this.initialize(img.ZV4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,48,54);


(lib.ZV5 = function() {
	this.initialize(img.ZV5);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,34,32);


(lib.ZV_randomine = function() {
	this.initialize(img.ZV_randomine);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,62,63);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.zv_random = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ZV_randomine();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,62,63);


(lib.z5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ZV5();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,34,32);


(lib.z4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ZV4();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,48,54);


(lib.z3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ZV3();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,46,34);


(lib.z2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ZV2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,35,29);


(lib.z1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ZV1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,61,39);


(lib.tx4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A1NCRQgXgNAAgYQAAgMAJgKQAHgIAKgFQgNgHAAgNQAAgQAUgIQgJgFgHgMQgIgNAAgPQAAgYASgSQARgRAZAAQAOAAALAGIAqAAIAAAYIgQAAQAIAMAAARQAAAYgRARQgSAPgYAAQgOAAgIAFQgHACAAAGQAAAIAbAAQAmAAASALQATALAAAZQAAAYgXANQgTALgdAAQgcAAgUgLgA1DBsQAAAJALAFQALAHAQgBQAQAAALgEQAMgHAAgJQAAgTgqAAQgjAAAAATgA00glQgHAJAAAMQAAAMAHAIQAIAIANAAQAMAAAIgIQAIgIAAgMQAAgMgHgJQgIgLgNAAQgNAAgIALgAF4CYIAAjeIAgAAIAAAJQAPgPAWAAQAcAAAVAYQAUAYAAAfQAAAggUAXQgVAYgcAAQgXAAgOgOIAABUgAGYgiIAABJQAPAPAPAAQASAAANgQQANgPAAgUQAAgUgNgPQgNgPgSgBQgOAAgQAOgAcsB/QgKgIAAgNQAAgIAHgKIAHgLIgUAAIAAgSQgFAJgKAGQgNAIgOAAQgWAAgOgRQgOgQAAgXIAAhgIAgAAIAABgQAAAKAHAJQAIAJAKAAQARAAAKgQQAIgNAAgRIAAhOIAgAAIAACTQgFAGgEAJQgEAIAAADQAAAMAUAAIAAATQgOAAgJgHgAK0BAIAPgVQAQALAXAAQAXAAAAgSQAAgKglgPQglgOAAgcQAAgVAQgMQAOgMAXAAQAYAAAZASIgPAXQgRgNgRAAQgKABgFAEQgGAFAAAHQAAAIAlAPQAkAOAAAeQAAAug2AAQgdAAgZgSgAInBFQgOgNAAgVQAAguBDAAQAOAAAKACIAAgMQAAgLgJgJQgIgGgKgBQgLAAgHADQgLADgKAJIgTgTQAagYAgAAQAZAAAQAPQARAQAAAYIAABiIgfAAIAAgOQgQATgaAAQgVAAgOgNgAI4AjQAAAHAIAFQAHAGAIAAQARAAAKgIQAKgIAAgJIAAgOIgYgBQgkAAAAAWgApGA6QgXgXAAggQAAggAVgXQAWgXAgAAQAeAAAVAUQAWAUAAAjIAAADIh0AAQABATAOAQQAOAQATAAQAaAAAUgOIAPAXQgZATgmAAQggAAgXgYgAo6gTIBQAAQgIgdggAAQgfAAgJAdgAvRBBQgOgQAAgXIAAhgIAgAAIAABgQAAAKAHAJQAIAJAKAAQARAAAKgQQAIgNAAgRIAAhOIAgAAIAACTIggAAIAAgSQgFAJgKAGQgNAIgOAAQgWAAgOgRgAxvBFQgOgNAAgVQAAguBDAAQAOAAAKACIAAgMQAAgLgJgJQgIgGgKgBQgLAAgHADQgLADgKAJIgSgTQAZgYAgAAQAZAAARAPQARAQAAAYIAABiIggAAIAAgOQgQATgaAAQgVAAgOgNgAxeAjQAAAHAIAFQAHAGAIAAQARAAAKgIQAKgIAAgJIAAgOIgYgBQgkAAAAAWgA3tBBQgNgQAAgXIAAhgIAgAAIAABgQAAAKAHAJQAHAJALAAQARAAAKgQQAIgNAAgRIAAhOIAgAAIAACTIggAAIAAgSQgGAJgKAGQgMAIgOAAQgXAAgOgRgA6KBFQgOgNAAgVQAAguBDAAQAOAAAKACIAAgMQAAgLgJgJQgIgGgKgBQgLAAgHADQgLADgKAJIgSgTQAZgYAgAAQAZAAAQAPQARAQAAAYIAABiIgfAAIAAgOQgQATgaAAQgVAAgOgNgA55AjQAAAHAIAFQAHAGAIAAQARAAAKgIQAKgIAAgJIAAgOIgYgBQgkAAAAAWgA8tA6QgVgXAAggQAAgfAVgYQAVgYAcAAQAVAAAQAPIAAhaIAgAAIAADkIggAAIAAgJQgPAOgWAAQgcAAgVgYgA8UggQgNAPAAAUQAAAUANAPQANAQASAAQAOAAAQgPIAAhJQgRgOgNAAQgSABgNAPgAB0AtQgWghAAgwQAAgwAUggQAYgmArAAQArAAAYAmQAVAgAAAwQAAAvgXAiQgYAkgpAAQgpAAgYgkgACMhhQgNAZAAAkQAAAiANAYQAPAcAaAAQAaAAAPgcQAOgYAAgiQAAgkgNgZQgPgcgbAAQgaAAgPAcgAhbAtQgWghAAgwQAAgwAVggQAYgmAqAAQAqAAAYAmQAVAgAAAwQAAAvgXAiQgYAkgoAAQgpAAgYgkgAhDhhQgNAZAAAkQAAAiANAYQAPAcAaAAQAaAAAOgcQAOgYAAgiQAAgkgNgZQgPgcgaAAQgaAAgPAcgAZ9BNIAAhfQAAgLgHgJQgJgKgMAAQgOAAgJAMQgIAJAAAPIAABZIgfAAIAAhfQAAgMgGgIQgGgKgLAAQgRABgKAPQgJANAAATIAABNIgfAAIAAiTIAfAAIAAASQAGgJAKgGQANgIAOAAQAaAAAMAWQAGgIAMgHQANgHAQAAQAXAAAPARQAPAQAAAYIAABfgAWEBNIAAiTIAgAAIAACTgAVLBNIhOhDIAABDIggAAIAAjkIAgAAIAACPIBBg+IAoAAIhNBGIBaBNgASaBNIAAhfQAAgLgHgJQgIgKgKAAQgRABgKAPQgIANAAATIAABNIggAAIAAiTIAgAAIAAASQAFgJAKgGQANgIAOAAQAWAAAOARQAOAQAAAYIAABfgAP5BNIAAiTIAgAAIAACTgAODBNIAAiTIAgAAIAAAQQAFgHAIgHQAMgHALgBQANAAARAOIgPAXQgLgJgLAAQgOAAgIARQgHAOAAARIAABNgAM/BNIAAiTIAfAAIAACTgAkjBNIBriIQAJgMAAgRQAAgRgLgLQgKgJgMAAQgagBgdAVIgRgYQAkgaAkAAQAaAAATAPQAWATAAAhQAAAYgUAZIhFBWIBfAAIAAAegAmvBNIAAiTIAfAAIAACTgAqbBNIAAhfQAAgLgHgJQgHgKgLAAQgRABgJAPQgJANAAATIAABNIggAAIAAiTIAgAAIAAASQAGgJAKgGQAMgIAOAAQAXAAAOARQANAQAAAYIAABfgAy9BNIAAiTIAfAAIAACTgAWHh1QgFgFAAgIQAAgIAFgFQAFgFAHAAQAIAAAGAFQAFAFAAAIQAAAIgFAFQgGAFgIAAQgHAAgFgFgAP8h1QgFgFAAgIQAAgIAFgFQAFgFAIAAQAIAAAFAFQAFAFAAAIQAAAIgFAFQgFAFgIAAQgIAAgFgFgANCh1QgFgFAAgIQAAgIAFgFQAEgFAIAAQAIAAAFAFQAFAFAAAIQAAAIgFAFQgFAFgIAAQgIAAgEgFgAmsh1QgFgFAAgIQAAgIAFgFQAEgFAIAAQAIAAAGAFQAFAFAAAIQAAAIgFAFQgGAFgIAAQgIAAgEgFgAy6h1QgFgFAAgIQAAgIAFgFQAEgFAIAAQAIAAAFAFQAFAFAAAIQAAAIgFAFQgFAFgIAAQgIAAgEgFg");
	this.shape.setTransform(185.875,15.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,371.8,31.2);


(lib.tx3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AIbgvIAAEDIhOAAIAAm5IEgEUIAAkHIBNAAIAAG+gAmNjYIBTAAIB9EYIB9kYIBUAAIjRG+gAslCZQhBhAAAhbQAAhaBBhBQBBhBBbAAQBbAABBBBQBABBAABaQAABahBBBQhBBBhaAAQhbAAhBhBgAruhqQgpAsAAA8QAAA8ApAsQAqAuA7AAQA7AAAqguQAogsAAg8QAAg8gogsQgqgug7AAQg7AAgqAugATJDUIgqhhIikAAIgrBhIhTAAIDQm5IDOG5gAQZAtIBoAAIg0h1gAE4DUIgqhhIikAAIgrBhIhRAAIDOm5IDOG5gACIAtIBoAAIg0h1gA0aDUIAAmsICKAAQBeAAA+A+QA9A+AABaQAABag9A+Qg+A+heAAgAzNCPIA9AAQA8AAAogrQAngqAAg8QAAg8gngqQgogqg8AAIg9AAg");
	this.shape.setTransform(130.725,22.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,261.5,46);


(lib.tx2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AByDdIAAkFIhxBzIhyhzIAAEFIhOAAIAAm5IDAC9IC/i9IAAG5g");
	this.shape.setTransform(19.2,22.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ai8CfQgXgXgPgcQgYguAAg5QAAheA+g/QA/hABgAAQBPAABEAwIglA5Qg1gjg5AAQg+AAgpAsQgoArAABAQAAA8AnArIACACQApAsA9ABQAUgBAWgFQAXgHATgKIAAhBIhOAAIAAhFICXAAIAACpQhPA5hOAAQhgAAg/hBgAIGDbIgqhiIikAAIgqBiIhTAAIDPm6IDPG6gAFXAzIBoAAIg1h1gApYDbIAAmtIEFAAIAABGIi3AAIAABuICgAAIAABFIigAAIAABuIC8AAIAABGg");
	this.shape_1.setTransform(108.525,22.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,168.6,44.8);


(lib.tx1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AB8DdIgphhIijAAIgrBhIhTAAIDPm5IDOG5gAgyA2IBnAAIg0h1g");
	this.shape.setTransform(165.975,22.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhoguIAAEDIhOAAIAAm6IEfEVIAAkIIBOAAIAAG+g");
	this.shape_1.setTransform(120.35,22.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AiEDXIAAmtIEDAAIAABGIi1AAIAABuICfAAIAABFIifAAIAABuIC7AAIAABGg");
	this.shape_2.setTransform(79.6,22.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgmDXIAAmtIBNAAIAAGtg");
	this.shape_3.setTransform(52.375,22.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AjQjeIBUAAIB8EYIB8kYIBVAAIjRG9g");
	this.shape_4.setTransform(20.9,23.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,186.7,46);


(lib.Symbol4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Snaige_4();
	this.instance.setTransform(142.25,69.4,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(142.3,69.4,6.399999999999977,5.099999999999994);


(lib.Symbol3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Snaige_2();
	this.instance.setTransform(0,0,0.54,0.54);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,5.4,5.4);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Snaige_3();
	this.instance.setTransform(0,0,0.6111,0.6111);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,8.6,7.4);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Snaige_1();
	this.instance.setTransform(0,0,0.4469,0.4469);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,14.3,14.3);


(lib.pagaliukas_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.pagaliukas();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,49,50);


(lib.kortele_v = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.kortele();
	this.instance.setTransform(610.85,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(610.9,87.4,545.0000000000001,387);


(lib.Group = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Group_0();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group, new cjs.Rectangle(0,0,184,46), null);


(lib.ClipGroup_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Au0EDIAAoFIdpAAIAAIFg");
	mask.setTransform(94.9,25.9);

	// Layer_3
	this.instance = new lib.Image();
	this.instance.setTransform(0,0,0.24,0.24);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_2, new cjs.Rectangle(0,0,189.8,51.8), null);


(lib.Snaiges_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3_copy_copy
	this.instance = new lib.Symbol4("synched",0);
	this.instance.setTransform(507.45,182.1,1,1,0,0,0,0.3,34.2);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(58).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:592.15,y:260.6},0).wait(1).to({x:545.6,y:295.2},0).wait(1).to({x:509.1,y:325.3},0).wait(1).to({x:480.3,y:351.85},0).wait(1).to({x:457.65,y:375.6},0).wait(1).to({x:439.95,y:397.05},0).wait(1).to({x:426.4,y:416.5},0).wait(1).to({x:416.35,y:434.3},0).wait(1).to({x:409.2,y:450.7},0).wait(1).to({x:404.6,y:465.8},0).wait(1).to({x:402.2,y:479.75},0).wait(1).to({x:401.65,y:492.75},0).wait(1).to({x:402.75,y:504.85},0).wait(1).to({x:405.25,y:516.15},0).wait(1).to({x:409,y:526.7},0).wait(1).to({x:413.8,y:536.65},0).wait(1).to({x:419.45,y:545.95},0).wait(1).to({x:425.9,y:554.75},0).wait(1).to({x:432.95,y:563.05},0).wait(1).to({x:440.55,y:570.9},0).wait(1).to({x:448.45,y:578.35},0).wait(1).to({x:456.7,y:585.45},0).wait(1).to({x:465.05,y:592.2},0).wait(1).to({x:473.5,y:598.65},0).wait(1).to({x:481.85,y:604.8},0).wait(1).to({x:490.05,y:610.75},0).wait(1).to({x:498,y:616.5},0).wait(1).to({x:505.55,y:622.05},0).wait(1).to({x:512.6,y:627.45},0).wait(1).to({x:519,y:632.75},0).wait(1).to({x:524.65,y:637.95},0).wait(1).to({x:529.35,y:643.1},0).wait(1).to({x:533,y:648.2},0).wait(1).to({x:535.35,y:653.35},0).wait(1).to({x:536.2,y:658.55},0).wait(1).to({x:535.35,y:663.85},0).wait(1).to({x:532.45,y:669.3},0).wait(1).to({x:527.25,y:675},0).wait(1).to({x:519.3,y:680.95},0).wait(1).to({x:508.15,y:687.25},0).wait(1).to({x:493.1,y:694},0).wait(1).to({x:473.35,y:701.4},0).wait(1).to({x:447.9,y:709.6},0).wait(1).to({x:415.1,y:718.8},0).wait(1).to({x:372.85,y:729.45},0).wait(1).to({x:317.55,y:742.1},0).to({_off:true},1).wait(45));

	// Layer_2_copy_copy
	this.instance_1 = new lib.Symbol2("synched",0);
	this.instance_1.setTransform(417.3,372.8,1,1,0,0,0,0.4,49.4);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(76).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:378.4,y:337.2},0).wait(1).to({x:347.4,y:346.75},0).wait(1).to({x:325,y:355.9},0).wait(1).to({x:309.15,y:364.75},0).wait(1).to({x:298.5,y:373.35},0).wait(1).to({x:292.1,y:381.8},0).wait(1).to({x:289.2,y:390.1},0).wait(1).to({x:289.25,y:398.3},0).wait(1).to({x:291.85,y:406.35},0).wait(1).to({x:296.55,y:414.4},0).wait(1).to({x:303.15,y:422.35},0).wait(1).to({x:311.3,y:430.3},0).wait(1).to({x:320.9,y:438.15},0).wait(1).to({x:331.65,y:446.05},0).wait(1).to({x:343.45,y:453.9},0).wait(1).to({x:356.15,y:461.75},0).wait(1).to({x:369.6,y:469.65},0).wait(1).to({x:383.7,y:477.5},0).wait(1).to({x:398.35,y:485.4},0).wait(1).to({x:413.4,y:493.35},0).wait(1).to({x:428.75,y:501.3},0).wait(1).to({x:444.3,y:509.35},0).wait(1).to({x:460.05,y:517.4},0).wait(1).to({x:475.8,y:525.5},0).wait(1).to({x:491.5,y:533.7},0).wait(1).to({x:507.05,y:541.95},0).wait(1).to({x:522.4,y:550.3},0).wait(1).to({x:537.35,y:558.75},0).wait(1).to({x:551.9,y:567.3},0).wait(1).to({x:565.9,y:575.95},0).wait(1).to({x:579.2,y:584.75},0).wait(1).to({x:591.75,y:593.65},0).wait(1).to({x:603.35,y:602.75},0).wait(1).to({x:613.85,y:612},0).wait(1).to({x:623.05,y:621.45},0).wait(1).to({x:630.8,y:631.1},0).wait(1).to({x:636.8,y:641.05},0).wait(1).to({x:640.8,y:651.2},0).wait(1).to({x:642.45,y:661.75},0).wait(1).to({x:641.3,y:672.6},0).wait(1).to({x:636.8,y:683.95},0).wait(1).to({x:628.35,y:695.75},0).wait(1).to({x:614.95,y:708.2},0).wait(1).to({x:595.3,y:721.45},0).wait(1).to({x:567.45,y:735.7},0).wait(1).to({x:528.45,y:751.35},0).to({_off:true},1).wait(27));

	// Layer_1_copy_copy
	this.instance_2 = new lib.Symbol1("synched",0);
	this.instance_2.setTransform(662.95,250.05,1,1,0,0,0,189.3,-123.2);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(75).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:470.95,y:426.6},0).wait(1).to({x:461.8,y:462.15},0).wait(1).to({x:453.15,y:489.55},0).wait(1).to({x:444.9,y:510.55},0).wait(1).to({x:437,y:526.4},0).wait(1).to({x:429.45,y:537.95},0).wait(1).to({x:422.2,y:546.05},0).wait(1).to({x:415.2,y:551.15},0).wait(1).to({x:408.5,y:553.75},0).wait(1).to({x:402,y:554.2},0).wait(1).to({x:395.8,y:552.95},0).wait(1).to({x:389.8,y:550.1},0).wait(1).to({x:384,y:546.05},0).wait(1).to({x:378.5,y:540.95},0).wait(1).to({x:373.15,y:535},0).wait(1).to({x:368.05,y:528.35},0).wait(1).to({x:363.2,y:521.25},0).wait(1).to({x:358.55,y:513.75},0).wait(1).to({x:354.15,y:506.1},0).wait(1).to({x:350,y:498.35},0).wait(1).to({x:346.05,y:490.75},0).wait(1).to({x:342.35,y:483.35},0).wait(1).to({x:338.95,y:476.3},0).wait(1).to({x:335.8,y:469.85},0).wait(1).to({x:332.9,y:464},0).wait(1).to({x:330.3,y:459},0).wait(1).to({x:328.05,y:455},0).wait(1).to({x:326.05,y:452.2},0).wait(1).to({x:324.45,y:450.8},0).wait(1).to({x:323.2,y:451},0).wait(1).to({x:322.35,y:453},0).wait(1).to({x:321.95,y:457.2},0).wait(1).to({x:322,y:463.8},0).wait(1).to({x:322.55,y:473.25},0).wait(1).to({x:323.7,y:486},0).wait(1).to({x:325.5,y:502.6},0).wait(1).to({x:328,y:523.65},0).wait(1).to({x:331.4,y:550.05},0).wait(1).to({x:335.75,y:582.95},0).wait(1).to({x:341.3,y:623.7},0).wait(1).to({x:348.3,y:674.5},0).wait(1).to({x:357.25,y:738.35},0).to({_off:true},1).wait(32));

	// Layer_4_copy
	this.instance_3 = new lib.Symbol3("synched",0);
	this.instance_3.setTransform(403.25,356.3,1,1,0,0,0,-10.1,33.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(67).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:389.55,y:374.55},0).wait(1).to({x:366.85,y:415.8},0).wait(1).to({x:347.4,y:450.35},0).wait(1).to({x:330.8,y:479.15},0).wait(1).to({x:316.65,y:502.9},0).wait(1).to({x:304.75,y:522.2},0).wait(1).to({x:294.8,y:537.6},0).wait(1).to({x:286.65,y:549.55},0).wait(1).to({x:280.1,y:558.35},0).wait(1).to({x:275,y:564.35},0).wait(1).to({x:271.3,y:567.85},0).wait(1).to({x:268.85,y:569.05},0).wait(1).to({x:267.5,y:568.25},0).wait(1).to({x:267.25,y:565.6},0).wait(1).to({x:268,y:561.35},0).wait(1).to({x:269.6,y:555.65},0).wait(1).to({x:272.1,y:548.65},0).wait(1).to({x:275.4,y:540.6},0).wait(1).to({x:279.45,y:531.55},0).wait(1).to({x:284.15,y:521.75},0).wait(1).to({x:289.45,y:511.3},0).wait(1).to({x:295.4,y:500.5},0).wait(1).to({x:301.85,y:489.4},0).wait(1).to({x:308.8,y:478.3},0).wait(1).to({x:316.2,y:467.35},0).wait(1).to({x:323.95,y:456.9},0).wait(1).to({x:332,y:447.25},0).wait(1).to({x:340.35,y:438.8},0).wait(1).to({x:361.25,y:426.35},0).wait(1).to({x:374.95,y:423.15},0).wait(1).to({x:386.65,y:422.6},0).wait(1).to({x:397.1,y:423.55},0).wait(1).to({x:406.75,y:425.65},0).wait(1).to({x:415.7,y:428.55},0).wait(1).to({x:424.1,y:432.25},0).wait(1).to({x:431.95,y:436.6},0).wait(1).to({x:439.4,y:441.55},0).wait(1).to({x:446.35,y:447.1},0).wait(1).to({x:452.85,y:453.2},0).wait(1).to({x:458.95,y:459.9},0).wait(1).to({x:464.6,y:467.15},0).wait(1).to({x:469.8,y:475.05},0).wait(1).to({x:474.55,y:483.55},0).wait(1).to({x:478.75,y:492.7},0).wait(1).to({x:482.45,y:502.6},0).wait(1).to({x:485.5,y:513.3},0).wait(1).to({x:487.9,y:524.9},0).wait(1).to({x:489.55,y:537.5},0).wait(1).to({x:490.35,y:551.25},0).wait(1).to({x:490.05,y:566.45},0).wait(1).to({x:488.45,y:583.4},0).wait(1).to({x:485.2,y:602.55},0).wait(1).to({x:479.6,y:624.8},0).wait(1).to({x:470.5,y:651.8},0).wait(1).to({x:454.8,y:687.6},0).wait(1).to({x:414.2,y:756.85},0).to({_off:true},1).wait(26));

	// Layer_3_copy
	this.instance_4 = new lib.Symbol4("synched",0);
	this.instance_4.setTransform(371,150.25,1,1,0,0,0,0.3,34.2);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(86).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:472.75,y:198.7},0).wait(1).to({x:440.35,y:209.7},0).wait(1).to({x:415.8,y:220.9},0).wait(1).to({x:397.35,y:232.35},0).wait(1).to({x:383.6,y:243.9},0).wait(1).to({x:373.75,y:255.6},0).wait(1).to({x:367.1,y:267.4},0).wait(1).to({x:363.1,y:279.3},0).wait(1).to({x:361.3,y:291.3},0).wait(1).to({x:361.45,y:303.35},0).wait(1).to({x:363.2,y:315.45},0).wait(1).to({x:366.35,y:327.65},0).wait(1).to({x:370.7,y:339.9},0).wait(1).to({x:376.05,y:352.2},0).wait(1).to({x:382.2,y:364.55},0).wait(1).to({x:389.15,y:376.95},0).wait(1).to({x:396.6,y:389.35},0).wait(1).to({x:404.55,y:401.85},0).wait(1).to({x:412.9,y:414.35},0).wait(1).to({x:421.45,y:426.95},0).wait(1).to({x:430.15,y:439.5},0).wait(1).to({x:438.95,y:452.15},0).wait(1).to({x:447.65,y:464.8},0).wait(1).to({x:456.3,y:477.5},0).wait(1).to({x:464.65,y:490.25},0).wait(1).to({x:472.7,y:503},0).wait(1).to({x:480.35,y:515.8},0).wait(1).to({x:487.5,y:528.6},0).wait(1).to({x:493.95,y:541.45},0).wait(1).to({x:499.7,y:554.35},0).wait(1).to({x:504.55,y:567.3},0).wait(1).to({x:508.35,y:580.25},0).wait(1).to({x:511,y:593.25},0).wait(1).to({x:512.3,y:606.25},0).wait(1).to({x:512.05,y:619.3},0).wait(1).to({x:510.05,y:632.4},0).wait(1).to({x:505.95,y:645.55},0).wait(1).to({x:499.5,y:658.75},0).wait(1).to({x:490.35,y:672},0).wait(1).to({x:477.9,y:685.25},0).wait(1).to({x:461.65,y:698.6},0).wait(1).to({x:440.8,y:712},0).wait(1).to({x:414.3,y:725.5},0).wait(1).to({x:380.7,y:739.05},0).wait(1).to({x:337.8,y:752.75},0).wait(1).to({x:282.25,y:766.6},0).to({_off:true},1).wait(17));

	// Layer_2_copy
	this.instance_5 = new lib.Symbol2("synched",0);
	this.instance_5.setTransform(255.9,263.45,1,1,0,0,0,0.4,49.4);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(95).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:216.8,y:228.4},0).wait(1).to({x:185.25,y:239.45},0).wait(1).to({x:162,y:250.75},0).wait(1).to({x:145.15,y:262.3},0).wait(1).to({x:133.35,y:274},0).wait(1).to({x:125.65,y:285.85},0).wait(1).to({x:121.35,y:297.8},0).wait(1).to({x:119.95,y:309.9},0).wait(1).to({x:121,y:322.1},0).wait(1).to({x:124.1,y:334.35},0).wait(1).to({x:129,y:346.75},0).wait(1).to({x:135.5,y:359.2},0).wait(1).to({x:143.3,y:371.7},0).wait(1).to({x:152.3,y:384.3},0).wait(1).to({x:162.3,y:397},0).wait(1).to({x:173.15,y:409.75},0).wait(1).to({x:184.75,y:422.5},0).wait(1).to({x:196.95,y:435.4},0).wait(1).to({x:209.7,y:448.3},0).wait(1).to({x:222.85,y:461.3},0).wait(1).to({x:236.25,y:474.3},0).wait(1).to({x:249.95,y:487.4},0).wait(1).to({x:263.75,y:500.55},0).wait(1).to({x:277.55,y:513.8},0).wait(1).to({x:291.35,y:527.05},0).wait(1).to({x:305,y:540.4},0).wait(1).to({x:318.45,y:553.75},0).wait(1).to({x:331.5,y:567.25},0).wait(1).to({x:344.2,y:580.75},0).wait(1).to({x:356.3,y:594.35},0).wait(1).to({x:367.8,y:608},0).wait(1).to({x:378.5,y:621.75},0).wait(1).to({x:388.35,y:635.55},0).wait(1).to({x:397.05,y:649.45},0).wait(1).to({x:404.6,y:663.4},0).wait(1).to({x:410.65,y:677.5},0).wait(1).to({x:415.05,y:691.65},0).wait(1).to({x:417.5,y:705.95},0).wait(1).to({x:417.65,y:720.35},0).wait(1).to({x:415.15,y:734.95},0).wait(1).to({x:409.4,y:749.65},0).wait(1).to({x:399.75,y:764.55},0).wait(1).to({x:385.35,y:779.7},0).wait(1).to({x:364.85,y:795.1},0).wait(1).to({x:336.5,y:810.8},0).wait(1).to({x:297.25,y:827.05},0).to({_off:true},1).wait(8));

	// Layer_1_copy
	this.instance_6 = new lib.Symbol1("synched",0);
	this.instance_6.setTransform(670.2,211.7,1,1,0,0,0,189.3,-123.2);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(93).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:478.1,y:388.1},0).wait(1).to({x:468.6,y:423.7},0).wait(1).to({x:459.4,y:451.6},0).wait(1).to({x:450.45,y:473.65},0).wait(1).to({x:441.7,y:491.1},0).wait(1).to({x:433.2,y:504.85},0).wait(1).to({x:424.85,y:515.5},0).wait(1).to({x:416.7,y:523.6},0).wait(1).to({x:408.75,y:529.55},0).wait(1).to({x:400.95,y:533.7},0).wait(1).to({x:393.3,y:536.3},0).wait(1).to({x:385.8,y:537.55},0).wait(1).to({x:378.5,y:537.7},0).wait(1).to({x:371.3,y:536.9},0).wait(1).to({x:364.3,y:535.35},0).wait(1).to({x:357.45,y:533.1},0).wait(1).to({x:350.75,y:530.35},0).wait(1).to({x:344.25,y:527.2},0).wait(1).to({x:337.9,y:523.75},0).wait(1).to({x:331.7,y:520.05},0).wait(1).to({x:325.7,y:516.3},0).wait(1).to({x:319.85,y:512.55},0).wait(1).to({x:314.25,y:508.85},0).wait(1).to({x:308.8,y:505.35},0).wait(1).to({x:303.55,y:502.15},0).wait(1).to({x:298.55,y:499.35},0).wait(1).to({x:293.75,y:496.95},0).wait(1).to({x:289.2,y:495.2},0).wait(1).to({x:284.85,y:494.1},0).wait(1).to({x:280.85,y:493.85},0).wait(1).to({x:277.1,y:494.55},0).wait(1).to({x:273.6,y:496.3},0).wait(1).to({x:270.5,y:499.3},0).wait(1).to({x:267.75,y:503.75},0).wait(1).to({x:265.35,y:509.85},0).wait(1).to({x:263.4,y:517.8},0).wait(1).to({x:261.9,y:527.85},0).wait(1).to({x:260.95,y:540.4},0).wait(1).to({x:260.6,y:555.85},0).wait(1).to({x:260.9,y:574.6},0).wait(1).to({x:262,y:597.4},0).wait(1).to({x:264,y:624.9},0).wait(1).to({x:267.1,y:658.3},0).wait(1).to({x:271.55,y:699.1},0).wait(1).to({x:277.75,y:749.45},0).wait(1).to({x:286.35,y:812.95},0).to({_off:true},1).wait(10));

	// Layer_2_copy_copy_copy_copy
	this.instance_7 = new lib.Symbol2("synched",0);
	this.instance_7.setTransform(344.5,398.2,1,1,0,0,0,-16,45.5);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(83).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:362.3,y:409.55},0).wait(1).to({x:353.8,y:453.95},0).wait(1).to({x:340.3,y:490.95},0).wait(1).to({x:322.75,y:521.55},0).wait(1).to({x:301.8,y:546.6},0).wait(1).to({x:278.05,y:566.8},0).wait(1).to({x:251.95,y:582.75},0).wait(1).to({x:223.95,y:594.9},0).wait(1).to({x:194.4,y:603.75},0).wait(1).to({x:163.7,y:609.55},0).wait(1).to({x:132.15,y:612.75},0).wait(1).to({x:100.05,y:613.55},0).wait(1).to({x:67.7,y:612.3},0).wait(1).to({x:35.3,y:609.15},0).wait(1).to({x:3.25,y:604.45},0).wait(1).to({x:-28.3,y:598.35},0).wait(1).to({x:-59,y:591.1},0).wait(1).to({x:-88.6,y:582.9},0).wait(1).to({x:-116.75,y:573.9},0).wait(1).to({x:-143.15,y:564.4},0).wait(1).to({x:-167.4,y:554.6},0).wait(1).to({x:-189.1,y:544.7},0).wait(1).to({x:-207.75,y:535},0).wait(1).to({x:-222.85,y:525.75},0).wait(1).to({x:-233.7,y:517.3},0).wait(1).to({x:-239.6,y:510},0).wait(1).to({y:504.3},0).wait(1).to({x:-232.45,y:500.85},0).wait(1).to({x:-187.65,y:496.95},0).wait(1).to({x:-157.65,y:498.05},0).wait(1).to({x:-131.95,y:500.6},0).wait(1).to({x:-108.75,y:504.1},0).wait(1).to({x:-87.3,y:508.3},0).wait(1).to({x:-67.2,y:513},0).wait(1).to({x:-48.25,y:518.15},0).wait(1).to({x:-30.4,y:523.75},0).wait(1).to({x:-13.45,y:529.8},0).wait(1).to({x:2.6,y:536.25},0).wait(1).to({x:17.65,y:543.1},0).wait(1).to({x:31.9,y:550.4},0).wait(1).to({x:45.15,y:558.15},0).wait(1).to({x:57.45,y:566.4},0).wait(1).to({x:68.65,y:575.2},0).wait(1).to({x:78.7,y:584.6},0).wait(1).to({x:87.4,y:594.7},0).wait(1).to({x:94.5,y:605.65},0).wait(1).to({x:99.7,y:617.6},0).wait(1).to({x:102.45,y:630.9},0).wait(1).to({x:101.9,y:646},0).wait(1).to({x:96.35,y:663.8},0).wait(1).to({x:81.6,y:686.7},0).wait(1).to({x:33.65,y:728.1},0).to({_off:true},1).wait(14));

	// Layer_4_copy_copy_copy
	this.instance_8 = new lib.Symbol3("synched",0);
	this.instance_8.setTransform(288.95,283.1,1,1,0,0,0,-10.1,33.5);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(90).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:274.15,y:301.85},0).wait(1).to({x:248.5,y:344.35},0).wait(1).to({x:224.5,y:380.85},0).wait(1).to({x:202,y:412.15},0).wait(1).to({x:180.9,y:438.85},0).wait(1).to({x:161.05,y:461.6},0).wait(1).to({x:142.45,y:480.7},0).wait(1).to({x:124.95,y:496.6},0).wait(1).to({x:108.55,y:509.65},0).wait(1).to({x:93.2,y:520.05},0).wait(1).to({x:78.9,y:528.05},0).wait(1).to({x:65.55,y:533.95},0).wait(1).to({x:53.25,y:537.85},0).wait(1).to({x:41.9,y:539.95},0).wait(1).to({x:31.55,y:540.45},0).wait(1).to({x:22.2,y:539.45},0).wait(1).to({x:13.85,y:537.1},0).wait(1).to({x:6.5,y:533.55},0).wait(1).to({x:0.3,y:528.9},0).wait(1).to({x:-4.8,y:523.3},0).wait(1).to({x:-8.8,y:516.9},0).wait(1).to({x:-11.55,y:509.75},0).wait(1).to({x:-13,y:502.05},0).wait(1).to({y:493.95},0).wait(1).to({x:-11.5,y:485.5},0).wait(1).to({x:-8.3,y:477.05},0).wait(1).to({x:-3.2,y:468.65},0).wait(1).to({x:4,y:460.65},0).wait(1).to({x:26.15,y:447.15},0).wait(1).to({x:41.55,y:442.45},0).wait(1).to({x:55,y:440.3},0).wait(1).to({x:67.35,y:439.65},0).wait(1).to({x:78.9,y:440.05},0).wait(1).to({x:89.75,y:441.3},0).wait(1).to({x:100.1,y:443.3},0).wait(1).to({x:109.95,y:445.9},0).wait(1).to({x:119.3,y:449.15},0).wait(1).to({x:128.25,y:452.95},0).wait(1).to({x:136.75,y:457.35},0).wait(1).to({x:144.85,y:462.3},0).wait(1).to({x:152.5,y:467.85},0).wait(1).to({x:159.7,y:473.95},0).wait(1).to({x:166.4,y:480.75},0).wait(1).to({x:172.6,y:488.15},0).wait(1).to({x:178.3,y:496.35},0).wait(1).to({x:183.35,y:505.3},0).wait(1).to({x:187.7,y:515.15},0).wait(1).to({x:191.35,y:526},0).wait(1).to({x:194.05,y:538.1},0).wait(1).to({x:195.75,y:551.55},0).wait(1).to({x:196.05,y:566.8},0).wait(1).to({x:194.7,y:584.3},0).wait(1).to({x:191,y:604.95},0).wait(1).to({x:183.65,y:630.35},0).wait(1).to({x:169.7,y:664.7},0).wait(1).to({x:130.3,y:732.85},0).to({_off:true},1).wait(3));

	// Layer_3_copy_copy_copy
	this.instance_9 = new lib.Symbol4("synched",0);
	this.instance_9.setTransform(378.5,314.05,1,1,0,0,0,0.3,34.2);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(102).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:480.65,y:361.95},0).wait(1).to({x:449.15,y:371.55},0).wait(1).to({x:425.95,y:380.8},0).wait(1).to({x:409.1,y:389.75},0).wait(1).to({x:397.3,y:398.45},0).wait(1).to({x:389.55,y:407},0).wait(1).to({x:385.15,y:415.4},0).wait(1).to({x:383.55,y:423.65},0).wait(1).to({x:384.3,y:431.85},0).wait(1).to({x:387.1,y:439.95},0).wait(1).to({x:391.6,y:448},0).wait(1).to({x:397.55,y:456},0).wait(1).to({x:404.75,y:463.9},0).wait(1).to({x:413,y:471.85},0).wait(1).to({x:422.2,y:479.75},0).wait(1).to({x:432.1,y:487.6},0).wait(1).to({x:442.65,y:495.45},0).wait(1).to({x:453.7,y:503.35},0).wait(1).to({x:465.1,y:511.2},0).wait(1).to({x:476.8,y:519.1},0).wait(1).to({x:488.65,y:527},0).wait(1).to({x:500.55,y:534.9},0).wait(1).to({x:512.45,y:542.85},0).wait(1).to({x:524.2,y:550.8},0).wait(1).to({x:535.75,y:558.85},0).wait(1).to({x:546.95,y:566.9},0).wait(1).to({x:557.7,y:575},0).wait(1).to({x:567.9,y:583.2},0).wait(1).to({x:577.45,y:591.4},0).wait(1).to({x:586.25,y:599.75},0).wait(1).to({x:594.1,y:608.15},0).wait(1).to({x:600.9,y:616.65},0).wait(1).to({x:606.5,y:625.25},0).wait(1).to({x:610.65,y:634},0).wait(1).to({x:613.2,y:642.85},0).wait(1).to({x:613.9,y:651.85},0).wait(1).to({x:612.5,y:661.05},0).wait(1).to({x:608.6,y:670.45},0).wait(1).to({x:601.8,y:680.05},0).wait(1).to({x:591.7,y:689.95},0).wait(1).to({x:577.55,y:700.1},0).wait(1).to({x:558.6,y:710.65},0).wait(1).to({x:533.75,y:721.65},0).wait(1).to({x:501.45,y:733.25},0).wait(1).to({x:459.5,y:745.55},0).wait(1).to({x:404.3,y:758.85},0).to({_off:true},1).wait(1));

	// Layer_2_copy_copy_copy
	this.instance_10 = new lib.Symbol2("synched",0);
	this.instance_10.setTransform(303.6,357.15,1,1,0,0,0,0.4,49.4);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(74).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:262.45,y:321.55},0).wait(1).to({x:225.65,y:331.05},0).wait(1).to({x:194.8,y:340.2},0).wait(1).to({x:168.55,y:349.05},0).wait(1).to({x:145.95,y:357.65},0).wait(1).to({x:126.3,y:366.05},0).wait(1).to({x:109.1,y:374.35},0).wait(1).to({x:93.95,y:382.5},0).wait(1).to({x:80.6,y:390.55},0).wait(1).to({x:68.7,y:398.55},0).wait(1).to({x:58.15,y:406.5},0).wait(1).to({x:48.7,y:414.4},0).wait(1).to({x:40.2,y:422.25},0).wait(1).to({x:32.6,y:430.1},0).wait(1).to({x:25.7,y:437.95},0).wait(1).to({x:19.45,y:445.75},0).wait(1).to({x:13.7,y:453.6},0).wait(1).to({x:8.4,y:461.45},0).wait(1).to({x:3.55,y:469.35},0).wait(1).to({x:-1,y:477.25},0).wait(1).to({x:-5.4,y:485.2},0).wait(1).to({x:-9.6,y:493.15},0).wait(1).to({x:-13.7,y:501.2},0).wait(1).to({x:-17.75,y:509.3},0).wait(1).to({x:-21.8,y:517.45},0).wait(1).to({x:-26,y:525.65},0).wait(1).to({x:-30.3,y:534},0).wait(1).to({x:-34.85,y:542.4},0).wait(1).to({x:-39.65,y:550.9},0).wait(1).to({x:-44.85,y:559.55},0).wait(1).to({x:-50.5,y:568.3},0).wait(1).to({x:-56.65,y:577.2},0).wait(1).to({x:-63.5,y:586.25},0).wait(1).to({x:-71.05,y:595.5},0).wait(1).to({x:-79.45,y:604.9},0).wait(1).to({x:-88.85,y:614.55},0).wait(1).to({x:-99.45,y:624.45},0).wait(1).to({x:-111.4,y:634.6},0).wait(1).to({x:-124.95,y:645.1},0).wait(1).to({x:-140.4,y:655.95},0).wait(1).to({x:-158.1,y:667.25},0).wait(1).to({x:-178.55,y:679.05},0).wait(1).to({x:-202.4,y:691.5},0).wait(1).to({x:-230.45,y:704.7},0).wait(1).to({x:-264.1,y:718.95},0).wait(1).to({x:-305.4,y:734.6},0).to({_off:true},1).wait(29));

	// Layer_1_copy_copy_copy
	this.instance_11 = new lib.Symbol1("synched",0);
	this.instance_11.setTransform(422.3,201.45,1,1,0,0,0,189.3,-123.1);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(95).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:197.55,y:408.15},0).wait(1).to({x:160.95,y:470.85},0).wait(1).to({x:129,y:522.85},0).wait(1).to({x:100.85,y:566.35},0).wait(1).to({x:75.8,y:602.95},0).wait(1).to({x:53.5,y:633.7},0).wait(1).to({x:33.5,y:659.5},0).wait(1).to({x:15.6,y:681.1},0).wait(1).to({x:-0.45,y:699.05},0).wait(1).to({x:-14.8,y:713.75},0).wait(1).to({x:-27.65,y:725.65},0).wait(1).to({x:-39.1,y:735.05},0).wait(1).to({x:-49.25,y:742.25},0).wait(1).to({x:-58.15,y:747.45},0).wait(1).to({x:-65.9,y:750.95},0).wait(1).to({x:-72.6,y:752.95},0).wait(1).to({x:-78.25,y:753.55},0).wait(1).to({x:-82.9,y:752.95},0).wait(1).to({x:-86.65,y:751.3},0).wait(1).to({x:-89.45,y:748.75},0).wait(1).to({x:-91.35,y:745.45},0).wait(1).to({x:-92.4,y:741.45},0).wait(1).to({x:-92.6,y:737},0).wait(1).to({x:-91.95,y:732.1},0).wait(1).to({x:-90.45,y:727},0).wait(1).to({x:-88.15,y:721.7},0).wait(1).to({x:-85,y:716.4},0).wait(1).to({x:-81,y:711.25},0).wait(1).to({x:-76.2,y:706.3},0).wait(1).to({x:-70.5,y:701.85},0).wait(1).to({x:-63.9,y:697.9},0).wait(1).to({x:-56.4,y:694.75},0).wait(1).to({x:-47.9,y:692.6},0).wait(1).to({x:-38.45,y:691.65},0).wait(1).to({x:-27.85,y:692.25},0).wait(1).to({x:-16.15,y:694.65},0).wait(1).to({x:-3.15,y:699.3},0).wait(1).to({x:11.2,y:706.75},0).wait(1).to({x:27.25,y:717.65},0).wait(1).to({x:45.1,y:732.85},0).wait(1).to({x:65.2,y:753.7},0).wait(1).to({x:88.05,y:782},0).to({_off:true},1).wait(12));

	// Layer_4_copy_copy
	this.instance_12 = new lib.Symbol3("synched",0);
	this.instance_12.setTransform(310.05,332,1,1,0,0,0,-10.1,33.5);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(58).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:311.55,y:319.15},0).wait(1).to({x:299.8,y:336.85},0).wait(1).to({x:287.65,y:354.2},0).wait(1).to({x:274.95,y:371.2},0).wait(1).to({x:261.75,y:387.85},0).wait(1).to({x:248,y:404},0).wait(1).to({x:233.75,y:419.65},0).wait(1).to({x:218.85,y:434.8},0).wait(1).to({x:203.3,y:449.3},0).wait(1).to({x:187.15,y:463.05},0).wait(1).to({x:170.35,y:476.05},0).wait(1).to({x:152.9,y:488.1},0).wait(1).to({x:134.8,y:499.15},0).wait(1).to({x:116.05,y:509.05},0).wait(1).to({x:96.65,y:517.7},0).wait(1).to({x:76.7,y:524.85},0).wait(1).to({x:56.2,y:530.4},0).wait(1).to({x:35.3,y:534.15},0).wait(1).to({x:14.2,y:535.95},0).wait(1).to({x:-7,y:535.6},0).wait(1).to({x:-28,y:532.85},0).wait(1).to({x:-48.55,y:527.5},0).wait(1).to({x:-68.05,y:519.25},0).wait(1).to({x:-85.65,y:507.5},0).wait(1).to({x:-99.5,y:491.5},0).wait(1).to({x:-104.35,y:471.25},0).wait(1).to({x:-94.5,y:452.95},0).wait(1).to({x:-80.15,y:443.1},0).wait(1).to({x:-64.05,y:436.8},0).wait(1).to({x:-46.65,y:436.5},0).wait(1).to({x:-31.15,y:444.05},0).wait(1).to({x:-19.35,y:456.6},0).wait(1).to({x:-11.95,y:472.35},0).wait(1).to({x:-6.15,y:488.75},0).wait(1).to({x:2.8,y:503.7},0).wait(1).to({x:13,y:517.85},0).wait(1).to({x:23.9,y:531.45},0).wait(1).to({x:35.4,y:544.5},0).wait(1).to({x:47.55,y:557},0).wait(1).to({x:60.25,y:568.95},0).wait(1).to({x:73.5,y:580.25},0).wait(1).to({x:86.8,y:591.5},0).wait(1).to({x:95.85,y:606.25},0).wait(1).to({x:98.95,y:623.35},0).wait(1).to({x:97.2,y:640.65},0).wait(1).to({x:92.25,y:657.35},0).wait(1).to({x:85.1,y:673.25},0).wait(1).to({x:76.35,y:688.3},0).wait(1).to({x:66.35,y:702.55},0).wait(1).to({x:55.2,y:715.95},0).wait(1).to({x:42.9,y:728.3},0).wait(1).to({x:29.4,y:739.3},0).wait(1).to({x:14.25,y:747.9},0).to({_off:true},1).wait(38));

	// Layer_3_copy_copy
	this.instance_13 = new lib.Symbol4("synched",0);
	this.instance_13.setTransform(269.1,327.2,1,1,0,0,0,0.3,34.2);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(104).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:369.15,y:375.1},0).wait(1).to({x:332.55,y:384.7},0).wait(1).to({x:302.35,y:393.85},0).wait(1).to({x:277.25,y:402.75},0).wait(1).to({x:256.25,y:411.35},0).wait(1).to({x:238.55,y:419.75},0).wait(1).to({x:223.65,y:427.95},0).wait(1).to({x:211.1,y:436.05},0).wait(1).to({x:200.5,y:444.05},0).wait(1).to({x:191.6,y:451.95},0).wait(1).to({x:184.15,y:459.75},0).wait(1).to({x:177.85,y:467.5},0).wait(1).to({x:172.55,y:475.25},0).wait(1).to({x:168.1,y:482.9},0).wait(1).to({x:164.35,y:490.55},0).wait(1).to({x:161.1,y:498.2},0).wait(1).to({x:158.3,y:505.85},0).wait(1).to({x:155.75,y:513.5},0).wait(1).to({x:153.4,y:521.15},0).wait(1).to({x:151.1,y:528.85},0).wait(1).to({x:148.75,y:536.6},0).wait(1).to({x:146.25,y:544.35},0).wait(1).to({x:143.5,y:552.15},0).wait(1).to({x:140.3,y:560.05},0).wait(1).to({x:136.6,y:568},0).wait(1).to({x:132.25,y:576.05},0).wait(1).to({x:127.15,y:584.15},0).wait(1).to({x:121.2,y:592.4},0).wait(1).to({x:114.1,y:600.75},0).wait(1).to({x:105.85,y:609.25},0).wait(1).to({x:96.1,y:617.85},0).wait(1).to({x:84.75,y:626.7},0).wait(1).to({x:71.5,y:635.7},0).wait(1).to({x:56.1,y:644.9},0).wait(1).to({x:38.1,y:654.4},0).wait(1).to({x:17.2,y:664.2},0).wait(1).to({x:-7.2,y:674.3},0).wait(1).to({x:-35.7,y:684.85},0).wait(1).to({x:-69.2,y:695.85},0).wait(1).to({x:-108.85,y:707.5},0).wait(1).to({x:-156.2,y:719.85},0).wait(1).to({x:-213.7,y:733.2},0).to({_off:true},1).wait(3));

	// Layer_2_copy_copy
	this.instance_14 = new lib.Symbol2("synched",0);
	this.instance_14.setTransform(94.2,419.85,1,1,0,0,0,0.4,49.4);
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(87).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:54.45,y:384.25},0).wait(1).to({x:21.7,y:393.9},0).wait(1).to({x:-2.7,y:403.15},0).wait(1).to({x:-20.65,y:412.05},0).wait(1).to({x:-33.25,y:420.8},0).wait(1).to({x:-41.45,y:429.3},0).wait(1).to({x:-46,y:437.65},0).wait(1).to({x:-47.45,y:445.95},0).wait(1).to({x:-46.2,y:454.1},0).wait(1).to({x:-42.7,y:462.2},0).wait(1).to({x:-37.25,y:470.25},0).wait(1).to({x:-30.1,y:478.25},0).wait(1).to({x:-21.5,y:486.2},0).wait(1).to({x:-11.65,y:494.2},0).wait(1).to({x:-0.7,y:502.15},0).wait(1).to({x:11,y:510.15},0).wait(1).to({x:23.5,y:518.15},0).wait(1).to({x:36.6,y:526.2},0).wait(1).to({x:50.15,y:534.3},0).wait(1).to({x:63.95,y:542.45},0).wait(1).to({x:77.95,y:550.65},0).wait(1).to({x:92,y:558.9},0).wait(1).to({x:106,y:567.3},0).wait(1).to({x:119.8,y:575.75},0).wait(1).to({x:133.2,y:584.3},0).wait(1).to({x:146.2,y:593},0).wait(1).to({x:158.55,y:601.8},0).wait(1).to({x:170.1,y:610.8},0).wait(1).to({x:180.75,y:619.95},0).wait(1).to({x:190.3,y:629.3},0).wait(1).to({x:198.5,y:638.85},0).wait(1).to({x:205.15,y:648.6},0).wait(1).to({x:209.95,y:658.65},0).wait(1).to({x:212.65,y:669},0).wait(1).to({x:212.9,y:679.7},0).wait(1).to({x:210.15,y:690.75},0).wait(1).to({x:204,y:702.3},0).wait(1).to({x:193.65,y:714.4},0).wait(1).to({x:178.3,y:727.1},0).wait(1).to({x:156.7,y:740.6},0).wait(1).to({x:127.2,y:755.05},0).wait(1).to({x:87.4,y:770.8},0).to({_off:true},1).wait(20));

	// Layer_1_copy_copy
	this.instance_15 = new lib.Symbol1("synched",0);
	this.instance_15.setTransform(360.15,253.55,1,1,0,0,0,7,7.9);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(103).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:350.55,y:300.25},0).wait(1).to({x:341.55,y:339.05},0).wait(1).to({x:333,y:371.15},0).wait(1).to({x:324.85,y:398},0).wait(1).to({x:316.9,y:420.6},0).wait(1).to({x:309.15,y:439.6},0).wait(1).to({x:301.5,y:455.65},0).wait(1).to({x:293.95,y:469.15},0).wait(1).to({x:286.4,y:480.55},0).wait(1).to({x:278.9,y:490.05},0).wait(1).to({x:271.35,y:497.95},0).wait(1).to({x:263.75,y:504.5},0).wait(1).to({x:256.1,y:509.85},0).wait(1).to({x:248.3,y:514.15},0).wait(1).to({x:240.45,y:517.6},0).wait(1).to({x:232.4,y:520.35},0).wait(1).to({x:224.25,y:522.45},0).wait(1).to({x:215.85,y:524.05},0).wait(1).to({x:207.3,y:525.25},0).wait(1).to({x:198.55,y:526.2},0).wait(1).to({x:189.5,y:527},0).wait(1).to({x:180.25,y:527.7},0).wait(1).to({x:170.65,y:528.4},0).wait(1).to({x:160.75,y:529.25},0).wait(1).to({x:150.55,y:530.3},0).wait(1).to({x:139.9,y:531.7},0).wait(1).to({x:128.9,y:533.55},0).wait(1).to({x:117.4,y:536},0).wait(1).to({x:105.45,y:539.1},0).wait(1).to({x:92.95,y:543.05},0).wait(1).to({x:79.85,y:548},0).wait(1).to({x:66.1,y:554.1},0).wait(1).to({x:51.6,y:561.6},0).wait(1).to({x:36.25,y:570.7},0).wait(1).to({x:20,y:581.75},0).wait(1).to({x:2.7,y:594.95},0).wait(1).to({x:-15.85,y:610.9},0).wait(1).to({x:-35.85,y:629.95},0).wait(1).to({x:-57.5,y:652.9},0).wait(1).to({x:-81.25,y:680.65},0).wait(1).to({x:-107.6,y:714.45},0).wait(1).to({x:-137.25,y:756.25},0).to({_off:true},1).wait(4));

	// Layer_2_copy_copy_copy
	this.instance_16 = new lib.Symbol2("synched",0);
	this.instance_16.setTransform(149.1,346.2,1,1,0,0,0,-16,45.5);
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(88).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:168.6,y:357.05},0).wait(1).to({x:164.75,y:400.1},0).wait(1).to({x:158.4,y:435},0).wait(1).to({x:150,y:462.9},0).wait(1).to({x:139.95,y:484.75},0).wait(1).to({x:128.5,y:501.35},0).wait(1).to({x:115.9,y:513.3},0).wait(1).to({x:102.45,y:521.15},0).wait(1).to({x:88.3,y:525.45},0).wait(1).to({x:73.65,y:526.6},0).wait(1).to({x:58.65,y:524.9},0).wait(1).to({x:43.45,y:520.7},0).wait(1).to({x:28.25,y:514.4},0).wait(1).to({x:13.15,y:506.2},0).wait(1).to({x:-1.6,y:496.4},0).wait(1).to({x:-15.95,y:485.25},0).wait(1).to({x:-29.75,y:473.05},0).wait(1).to({x:-42.8,y:459.95},0).wait(1).to({x:-54.95,y:446.25},0).wait(1).to({x:-65.95,y:432.25},0).wait(1).to({x:-75.7,y:418.15},0).wait(1).to({x:-83.85,y:404.3},0).wait(1).to({x:-90.2,y:390.95},0).wait(1).to({x:-94.4,y:378.5},0).wait(1).to({x:-96.15,y:367.35},0).wait(1).to({x:-94.9,y:357.95},0).wait(1).to({x:-90.25,y:350.9},0).wait(1).to({x:-81.4,y:346.95},0).wait(1).to({x:-52.9,y:344.5},0).wait(1).to({x:-45.3,y:347.8},0).wait(1).to({x:-43.3,y:353},0).wait(1).to({x:-44.25,y:359.35},0).wait(1).to({x:-47.05,y:366.65},0).wait(1).to({x:-51.15,y:374.75},0).wait(1).to({x:-56.15,y:383.55},0).wait(1).to({x:-61.95,y:393},0).wait(1).to({x:-68.25,y:403.2},0).wait(1).to({x:-75,y:414.05},0).wait(1).to({x:-82.05,y:425.6},0).wait(1).to({x:-89.4,y:437.95},0).wait(1).to({x:-96.85,y:451.1},0).wait(1).to({x:-104.45,y:465.15},0).wait(1).to({x:-112.05,y:480.15},0).wait(1).to({x:-119.6,y:496.35},0).wait(1).to({x:-127,y:513.85},0).wait(1).to({x:-134.15,y:532.9},0).wait(1).to({x:-140.85,y:553.95},0).wait(1).to({x:-147,y:577.5},0).wait(1).to({x:-152.15,y:604.5},0).wait(1).to({x:-155.7,y:636.85},0).wait(1).to({x:-156.1,y:679.05},0).wait(1).to({x:-144.15,y:757.3},0).to({_off:true},1).wait(9));

	// Layer_4_copy_copy
	this.instance_17 = new lib.Symbol3("synched",0);
	this.instance_17.setTransform(478.4,358.75,1,1,0,0,0,-10.1,33.5);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(66).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:462.7,y:377.1},0).wait(1).to({x:434.45,y:418.6},0).wait(1).to({x:406.55,y:453.55},0).wait(1).to({x:379.05,y:482.85},0).wait(1).to({x:352,y:507.2},0).wait(1).to({x:325.45,y:527.2},0).wait(1).to({x:299.4,y:543.4},0).wait(1).to({x:273.95,y:556.1},0).wait(1).to({x:249.2,y:565.8},0).wait(1).to({x:225.05,y:572.7},0).wait(1).to({x:201.7,y:577.1},0).wait(1).to({x:179.15,y:579.3},0).wait(1).to({x:157.4,y:579.45},0).wait(1).to({x:136.6,y:577.8},0).wait(1).to({x:116.8,y:574.5},0).wait(1).to({x:98.05,y:569.75},0).wait(1).to({x:80.45,y:563.7},0).wait(1).to({x:64.05,y:556.55},0).wait(1).to({x:49.05,y:548.4},0).wait(1).to({x:35.5,y:539.45},0).wait(1).to({x:23.6,y:529.85},0).wait(1).to({x:13.45,y:519.75},0).wait(1).to({x:5.3,y:509.35},0).wait(1).to({x:-0.65,y:498.85},0).wait(1).to({x:-4.15,y:488.45},0).wait(1).to({x:-4.85,y:478.4},0).wait(1).to({x:-2.3,y:469},0).wait(1).to({x:4,y:460.65},0).wait(1).to({x:20.5,y:447.7},0).wait(1).to({x:28.2,y:443.8},0).wait(1).to({x:33.45,y:442.45},0).wait(1).to({x:37.3,y:442.65},0).wait(1).to({x:40.2,y:443.9},0).wait(1).to({x:42.3,y:446.05},0).wait(1).to({x:43.8,y:448.9},0).wait(1).to({x:44.7,y:452.45},0).wait(1).to({x:45.1,y:456.55},0).wait(1).to({x:45.05,y:461.3},0).wait(1).to({x:44.5,y:466.55},0).wait(1).to({x:43.55,y:472.4},0).wait(1).to({x:42.1,y:478.85},0).wait(1).to({x:40.25,y:485.9},0).wait(1).to({x:37.9,y:493.55},0).wait(1).to({x:35.05,y:501.9},0).wait(1).to({x:31.65,y:510.95},0).wait(1).to({x:27.65,y:520.85},0).wait(1).to({x:23.05,y:531.6},0).wait(1).to({x:17.7,y:543.35},0).wait(1).to({x:11.5,y:556.3},0).wait(1).to({x:4.3,y:570.7},0).wait(1).to({x:-4.1,y:586.8},0).wait(1).to({x:-14.1,y:605.15},0).wait(1).to({x:-26.3,y:626.65},0).wait(1).to({x:-41.85,y:652.9},0).wait(1).to({x:-63.55,y:687.95},0).wait(1).to({x:-108.6,y:756.7},0).to({_off:true},1).wait(27));

	// Layer_1_copy_copy_copy
	this.instance_18 = new lib.Symbol1("synched",0);
	this.instance_18.setTransform(308.8,403.85,1,1,0,0,0,-26.7,88.5);
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(94).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:305.5,y:336.15},0).wait(1).to({x:272.85,y:350.1},0).wait(1).to({x:243.95,y:364.05},0).wait(1).to({x:218.3,y:378},0).wait(1).to({x:195.45,y:391.8},0).wait(1).to({x:175.05,y:405.35},0).wait(1).to({x:156.75,y:418.65},0).wait(1).to({x:140.35,y:431.55},0).wait(1).to({x:125.6,y:444.05},0).wait(1).to({x:112.35,y:456.05},0).wait(1).to({x:100.4,y:467.5},0).wait(1).to({x:89.55,y:478.4},0).wait(1).to({x:79.75,y:488.55},0).wait(1).to({x:70.8,y:497.95},0).wait(1).to({x:62.6,y:506.55},0).wait(1).to({x:55,y:514.25},0).wait(1).to({x:47.95,y:520.95},0).wait(1).to({x:41.3,y:526.55},0).wait(1).to({x:34.9,y:531},0).wait(1).to({x:28.65,y:534.05},0).wait(1).to({x:22.5,y:535.7},0).wait(1).to({x:16.25},0).wait(1).to({x:9.7,y:533.9},0).wait(1).to({x:2.85,y:530.1},0).wait(1).to({x:-4.6,y:523.95},0).wait(1).to({x:-12.9,y:515.2},0).wait(1).to({x:-22.25,y:503.4},0).wait(1).to({x:-33,y:488.1},0).wait(1).to({x:-43.45,y:468.75},0).wait(1).to({x:-45.15,y:462.05},0).wait(1).to({x:-44.7,y:458.95},0).wait(1).to({x:-43.15,y:457.9},0).wait(1).to({x:-41.05,y:458.35},0).wait(1).to({x:-38.6,y:459.95},0).wait(1).to({x:-35.95,y:462.5},0).wait(1).to({x:-33.2,y:465.95},0).wait(1).to({x:-30.45,y:470.2},0).wait(1).to({x:-27.75,y:475.25},0).wait(1).to({x:-25.15,y:481},0).wait(1).to({x:-22.75,y:487.5},0).wait(1).to({x:-20.5,y:494.8},0).wait(1).to({x:-18.6,y:502.85},0).wait(1).to({x:-17,y:511.75},0).wait(1).to({x:-15.85,y:521.55},0).wait(1).to({x:-15.15,y:532.35},0).wait(1).to({x:-15.1,y:544.3},0).wait(1).to({x:-15.8,y:557.55},0).wait(1).to({x:-17.45,y:572.3},0).wait(1).to({x:-20.3,y:588.9},0).wait(1).to({x:-24.75,y:607.95},0).wait(1).to({x:-31.45,y:630.25},0).wait(1).to({x:-41.7,y:657.6},0).wait(1).to({x:-58.6,y:694.15},0).wait(1).to({x:-100.9,y:765.1},0).to({_off:true},1).wait(1));

	// Layer_4_copy_copy
	this.instance_19 = new lib.Symbol3("synched",0);
	this.instance_19.setTransform(203.45,255.45,1,1,0,0,0,-10.1,33.5);
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(91).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:188.95,y:274.4},0).wait(1).to({x:164.1,y:317.45},0).wait(1).to({x:141.3,y:354.8},0).wait(1).to({x:120.4,y:387.15},0).wait(1).to({x:101.2,y:415.15},0).wait(1).to({x:83.5,y:439.35},0).wait(1).to({x:67.2,y:460.05},0).wait(1).to({x:52.25,y:477.7},0).wait(1).to({x:38.5,y:492.5},0).wait(1).to({x:25.95,y:504.8},0).wait(1).to({x:14.5,y:514.8},0).wait(1).to({x:4.1,y:522.65},0).wait(1).to({x:-5.2,y:528.6},0).wait(1).to({x:-13.55,y:532.75},0).wait(1).to({x:-20.9,y:535.25},0).wait(1).to({x:-27.3,y:536.3},0).wait(1).to({x:-32.7,y:535.95},0).wait(1).to({x:-37.15,y:534.35},0).wait(1).to({x:-40.65,y:531.6},0).wait(1).to({x:-43.1,y:527.8},0).wait(1).to({x:-44.55,y:523.1},0).wait(1).to({x:-45,y:517.55},0).wait(1).to({x:-44.3,y:511.3},0).wait(1).to({x:-42.45,y:504.45},0).wait(1).to({x:-39.35,y:497.15},0).wait(1).to({x:-34.9,y:489.5},0).wait(1).to({x:-29,y:481.65},0).wait(1).to({x:-21.5,y:473.85},0).wait(1).to({x:2.8,y:460.15},0).wait(1).to({x:20.8,y:455.7},0).wait(1).to({x:37,y:453.95},0).wait(1).to({x:52.05,y:453.85},0).wait(1).to({x:66.25,y:454.85},0).wait(1).to({x:79.8,y:456.8},0).wait(1).to({x:92.8,y:459.55},0).wait(1).to({x:105.25,y:463.05},0).wait(1).to({x:117.2,y:467.2},0).wait(1).to({x:128.65,y:472.05},0).wait(1).to({x:139.6,y:477.6},0).wait(1).to({x:150.05,y:483.8},0).wait(1).to({x:159.95,y:490.7},0).wait(1).to({x:169.35,y:498.35},0).wait(1).to({x:178.1,y:506.75},0).wait(1).to({x:186.2,y:516.05},0).wait(1).to({x:193.6,y:526.3},0).wait(1).to({x:200.15,y:537.65},0).wait(1).to({x:205.7,y:550.25},0).wait(1).to({x:210.15,y:564.3},0).wait(1).to({x:213.15,y:580.25},0).wait(1).to({x:214.35,y:598.6},0).wait(1).to({x:213,y:620.2},0).wait(1).to({x:207.75,y:646.8},0).wait(1).to({x:195.4,y:682.65},0).wait(1).to({x:156.35,y:753.1},0).to({_off:true},1).wait(4));

	// Layer_3_copy_copy
	this.instance_20 = new lib.Symbol4("synched",0);
	this.instance_20.setTransform(73.05,244.7,1,1,0,0,0,0.3,34.2);
	this.instance_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(85).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:173.6,y:292.3},0).wait(1).to({x:138.5,y:301.05},0).wait(1).to({x:110.45,y:308.95},0).wait(1).to({x:88,y:316.25},0).wait(1).to({x:70.05,y:323.05},0).wait(1).to({x:55.8,y:329.45},0).wait(1).to({x:44.65,y:335.5},0).wait(1).to({x:36.1,y:341.2},0).wait(1).to({x:29.75,y:346.75},0).wait(1).to({x:25.2,y:352.05},0).wait(1).to({x:22.3,y:357.15},0).wait(1).to({x:20.7,y:362.15},0).wait(1).to({x:20.2,y:367.05},0).wait(1).to({x:20.65,y:371.85},0).wait(1).to({x:21.9,y:376.6},0).wait(1).to({x:23.75,y:381.25},0).wait(1).to({x:26.05,y:385.9},0).wait(1).to({x:28.65,y:390.5},0).wait(1).to({x:31.5,y:395.1},0).wait(1).to({x:34.4,y:399.75},0).wait(1).to({x:37.25,y:404.4},0).wait(1).to({x:40,y:409.1},0).wait(1).to({x:42.4,y:413.85},0).wait(1).to({x:44.4,y:418.65},0).wait(1).to({x:45.85,y:423.55},0).wait(1).to({x:46.65,y:428.6},0).wait(1).to({x:46.6,y:433.75},0).wait(1).to({x:45.6,y:439.05},0).wait(1).to({x:43.45,y:444.5},0).wait(1).to({x:40,y:450.15},0).wait(1).to({x:34.95,y:456.05},0).wait(1).to({x:28.15,y:462.2},0).wait(1).to({x:19.3,y:468.6},0).wait(1).to({x:8.1,y:475.35},0).wait(1).to({x:-5.9,y:482.5},0).wait(1).to({x:-23.05,y:490.1},0).wait(1).to({x:-44,y:498.2},0).wait(1).to({x:-69.45,y:506.9},0).wait(1).to({x:-100.3,y:516.4},0).wait(1).to({x:-137.8,y:526.75},0).wait(1).to({x:-183.75,y:538.25},0).wait(1).to({x:-240.7,y:551.3},0).to({_off:true},1).wait(22));

	// Layer_2_copy_copy
	this.instance_21 = new lib.Symbol2("synched",0);
	this.instance_21.setTransform(54.8,401.5,1,1,0,0,0,0.4,49.4);
	this.instance_21._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(87).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:51.5,y:380.95},0).wait(1).to({x:47.6,y:402.8},0).wait(1).to({x:46.1,y:422.05},0).wait(1).to({x:46.45,y:439.25},0).wait(1).to({x:48.25,y:454.8},0).wait(1).to({x:51.2,y:468.9},0).wait(1).to({x:55.05,y:481.85},0).wait(1).to({x:59.6,y:493.8},0).wait(1).to({x:64.75,y:504.85},0).wait(1).to({x:70.35,y:515.15},0).wait(1).to({x:76.25,y:524.75},0).wait(1).to({x:82.4,y:533.8},0).wait(1).to({x:88.7,y:542.3},0).wait(1).to({x:95.05,y:550.35},0).wait(1).to({x:101.4,y:558},0).wait(1).to({x:107.7,y:565.3},0).wait(1).to({x:113.8,y:572.25},0).wait(1).to({x:119.75,y:579},0).wait(1).to({x:125.45,y:585.45},0).wait(1).to({x:130.8,y:591.75},0).wait(1).to({x:135.75,y:597.85},0).wait(1).to({x:140.25,y:603.8},0).wait(1).to({x:144.2,y:609.7},0).wait(1).to({x:147.6,y:615.5},0).wait(1).to({x:150.3,y:621.3},0).wait(1).to({x:152.25,y:627.05},0).wait(1).to({x:153.4,y:632.85},0).wait(1).to({x:153.6,y:638.7},0).wait(1).to({x:152.75,y:644.65},0).wait(1).to({x:150.75,y:650.75},0).wait(1).to({x:147.45,y:657.05},0).wait(1).to({x:142.7,y:663.6},0).wait(1).to({x:136.3,y:670.4},0).wait(1).to({x:128.05,y:677.55},0).wait(1).to({x:117.65,y:685.15},0).wait(1).to({x:104.9,y:693.3},0).wait(1).to({x:89.3,y:702.05},0).wait(1).to({x:70.4,y:711.55},0).wait(1).to({x:47.6,y:722.05},0).wait(1).to({x:19.95,y:733.7},0).wait(1).to({x:-13.6,y:746.95},0).wait(1).to({x:-55.05,y:762.2},0).to({_off:true},1).wait(20));

	// Layer_1_copy_copy
	this.instance_22 = new lib.Symbol1("synched",0);
	this.instance_22.setTransform(287.35,336,1,1,0,0,0,7,7.9);
	this.instance_22._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(81).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:283.9,y:346.85},0).wait(1).to({x:279.8,y:358.35},0).wait(1).to({x:275.55,y:369.85},0).wait(1).to({x:271.25,y:381.25},0).wait(1).to({x:266.95,y:392.7},0).wait(1).to({x:262.6,y:404.1},0).wait(1).to({x:258.25,y:415.55},0).wait(1).to({x:253.95,y:426.95},0).wait(1).to({x:249.65,y:438.4},0).wait(1).to({x:245.4,y:449.85},0).wait(1).to({x:241.2,y:461.35},0).wait(1).to({x:237.05,y:472.8},0).wait(1).to({x:232.95,y:484.35},0).wait(1).to({x:228.95,y:495.9},0).wait(1).to({x:225.05,y:507.45},0).wait(1).to({x:221.3,y:519.1},0).wait(1).to({x:217.75,y:530.8},0).wait(1).to({x:214.55,y:542.6},0).wait(1).to({x:211.85,y:554.5},0).wait(1).to({x:210.6,y:566.85},0).wait(1).to({x:215,y:577.85},0).wait(1).to({x:224.15,y:575.95},0).wait(1).to({x:230.05,y:565.25},0).wait(1).to({x:232.25,y:553.3},0).wait(1).to({x:229.15,y:542.35},0).wait(1).to({x:217.25,y:543.45},0).wait(1).to({x:207.3,y:550.35},0).wait(1).to({x:200.1,y:560.25},0).wait(1).to({x:194.25,y:570.95},0).wait(1).to({x:189.1,y:582.05},0).wait(1).to({x:184.5,y:593.35},0).wait(1).to({x:180.2,y:604.8},0).wait(1).to({x:176.2,y:616.35},0).wait(1).to({x:172.4,y:627.95},0).wait(1).to({x:168.8,y:639.6},0).wait(1).to({x:165.35,y:651.35},0).wait(1).to({x:162.05,y:663.1},0).wait(1).to({x:158.85,y:674.9},0).wait(1).to({x:155.85,y:686.75},0).wait(1).to({x:152.95,y:698.6},0).wait(1).to({x:150.25,y:710.55},0).wait(1).to({x:147.9,y:722.55},0).to({_off:true},1).wait(26));

	// Layer_2_copy_copy_copy
	this.instance_23 = new lib.Symbol2("synched",0);
	this.instance_23.setTransform(105.95,375.25,1,1,0,0,0,-16,45.5);
	this.instance_23._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(66).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:125.65,y:385.95},0).wait(1).to({x:122.35,y:428.6},0).wait(1).to({x:116.9,y:462.9},0).wait(1).to({x:109.65,y:490.05},0).wait(1).to({x:100.95,y:511},0).wait(1).to({x:91.05,y:526.55},0).wait(1).to({x:80.15,y:537.35},0).wait(1).to({x:68.5,y:544.05},0).wait(1).to({x:56.25,y:547.05},0).wait(1).to({x:43.6,y:546.8},0).wait(1).to({x:30.65,y:543.7},0).wait(1).to({x:17.6,y:538.15},0).wait(1).to({x:4.55,y:530.4},0).wait(1).to({x:-8.35,y:520.75},0).wait(1).to({x:-21,y:509.5},0).wait(1).to({x:-33.25,y:496.9},0).wait(1).to({x:-44.95,y:483.25},0).wait(1).to({x:-55.9,y:468.75},0).wait(1).to({x:-66.05,y:453.75},0).wait(1).to({x:-75.15,y:438.45},0).wait(1).to({x:-83.05,y:423.1},0).wait(1).to({x:-89.55,y:408.1},0).wait(1).to({x:-94.35,y:393.75},0).wait(1).to({x:-97.2,y:380.4},0).wait(1).to({x:-97.8,y:368.45},0).wait(1).to({x:-95.7,y:358.5},0).wait(1).to({x:-90.45,y:351.05},0).wait(1).to({x:-81.4,y:346.95},0).wait(1).to({x:-49,y:344.75},0).wait(1).to({x:-35.95,y:348.4},0).wait(1).to({x:-28.1,y:353.95},0).wait(1).to({x:-22.95,y:360.7},0).wait(1).to({x:-19.5,y:368.35},0).wait(1).to({x:-17.25,y:376.8},0).wait(1).to({x:-15.95,y:386},0).wait(1).to({x:-15.3,y:395.9},0).wait(1).to({x:-15.15,y:406.45},0).wait(1).to({x:-15.4,y:417.7},0).wait(1).to({x:-16,y:429.65},0).wait(1).to({x:-16.8,y:442.4},0).wait(1).to({x:-17.8,y:455.95},0).wait(1).to({x:-18.9,y:470.4},0).wait(1).to({x:-20,y:485.8},0).wait(1).to({x:-21.1,y:502.4},0).wait(1).to({x:-22.1,y:520.25},0).wait(1).to({x:-22.85,y:539.75},0).wait(1).to({x:-23.3,y:561.15},0).wait(1).to({x:-23.2,y:585.05},0).wait(1).to({x:-22.25,y:612.5},0).wait(1).to({x:-19.95,y:645.2},0).wait(1).to({x:-14.85,y:687.7},0).wait(1).to({x:1,y:766.2},0).to({_off:true},1).wait(31));

	// Layer_4_copy_copy
	this.instance_24 = new lib.Symbol3("synched",0);
	this.instance_24.setTransform(248.95,365.25,1,1,0,0,0,-10.1,33.5);
	this.instance_24._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(71).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:243.7,y:360.45},0).wait(1).to({x:226.1,y:383.25},0).wait(1).to({x:208.9,y:403.2},0).wait(1).to({x:192.2,y:420.65},0).wait(1).to({x:175.9,y:436},0).wait(1).to({x:160.1,y:449.35},0).wait(1).to({x:144.75,y:461},0).wait(1).to({x:129.95,y:471},0).wait(1).to({x:115.65,y:479.6},0).wait(1).to({x:101.9,y:486.85},0).wait(1).to({x:88.7,y:492.85},0).wait(1).to({x:76.15,y:497.7},0).wait(1).to({x:64.2,y:501.45},0).wait(1).to({x:52.95,y:504.25},0).wait(1).to({x:42.35,y:506.05},0).wait(1).to({x:32.55,y:507},0).wait(1).to({x:23.55,y:507.05},0).wait(1).to({x:15.45,y:506.35},0).wait(1).to({x:8.25,y:504.8},0).wait(1).to({x:2.1,y:502.6},0).wait(1).to({x:-3,y:499.6},0).wait(1).to({x:-6.85,y:495.95},0).wait(1).to({x:-9.45,y:491.65},0).wait(1).to({x:-10.55,y:486.7},0).wait(1).to({x:-10,y:481.1},0).wait(1).to({x:-7.55,y:474.9},0).wait(1).to({x:-3,y:468.05},0).wait(1).to({x:4,y:460.65},0).wait(1).to({x:25.95,y:447.7},0).wait(1).to({x:41.05,y:443.8},0).wait(1).to({x:54.25,y:442.45},0).wait(1).to({x:66.3,y:442.65},0).wait(1).to({x:77.5,y:443.9},0).wait(1).to({x:88.1,y:446.05},0).wait(1).to({x:98.1,y:448.9},0).wait(1).to({x:107.6,y:452.45},0).wait(1).to({x:116.7,y:456.55},0).wait(1).to({x:125.3,y:461.3},0).wait(1).to({x:133.5,y:466.55},0).wait(1).to({x:141.25,y:472.4},0).wait(1).to({x:148.55,y:478.85},0).wait(1).to({x:155.45,y:485.9},0).wait(1).to({x:161.85,y:493.55},0).wait(1).to({x:167.7,y:501.9},0).wait(1).to({x:173.05,y:510.95},0).wait(1).to({x:177.8,y:520.85},0).wait(1).to({x:181.85,y:531.6},0).wait(1).to({x:185.15,y:543.35},0).wait(1).to({x:187.55,y:556.3},0).wait(1).to({x:188.9,y:570.7},0).wait(1).to({x:188.95,y:586.8},0).wait(1).to({x:187.25,y:605.15},0).wait(1).to({x:183.25,y:626.65},0).wait(1).to({x:175.65,y:652.9},0).wait(1).to({x:161.4,y:687.95},0).wait(1).to({x:121.8,y:756.7},0).to({_off:true},1).wait(22));

	// Layer_3_copy_copy
	this.instance_25 = new lib.Symbol4("synched",0);
	this.instance_25.setTransform(142.85,252.85,1,1,0,0,0,0.3,34.2);
	this.instance_25._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(89).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:244.65,y:301},0).wait(1).to({x:212.35,y:311.2},0).wait(1).to({x:188,y:321.3},0).wait(1).to({x:169.7,y:331.3},0).wait(1).to({x:156.2,y:341.25},0).wait(1).to({x:146.6,y:351.15},0).wait(1).to({x:140.25,y:361},0).wait(1).to({x:136.55,y:370.85},0).wait(1).to({x:135.1,y:380.7},0).wait(1).to({x:135.55,y:390.5},0).wait(1).to({x:137.6,y:400.3},0).wait(1).to({x:141.1,y:410.1},0).wait(1).to({x:145.75,y:419.9},0).wait(1).to({x:151.45,y:429.75},0).wait(1).to({x:158,y:439.55},0).wait(1).to({x:165.25,y:449.35},0).wait(1).to({x:173.1,y:459.2},0).wait(1).to({x:181.45,y:469.05},0).wait(1).to({x:190.1,y:478.95},0).wait(1).to({x:199.05,y:488.85},0).wait(1).to({x:208.15,y:498.75},0).wait(1).to({x:217.3,y:508.75},0).wait(1).to({x:226.4,y:518.7},0).wait(1).to({x:235.4,y:528.75},0).wait(1).to({x:244.15,y:538.8},0).wait(1).to({x:252.6,y:548.85},0).wait(1).to({x:260.6,y:559},0).wait(1).to({x:268.1,y:569.2},0).wait(1).to({x:274.95,y:579.45},0).wait(1).to({x:281.05,y:589.75},0).wait(1).to({x:286.25,y:600.1},0).wait(1).to({x:290.45,y:610.5},0).wait(1).to({x:293.45,y:621},0).wait(1).to({x:295.1,y:631.6},0).wait(1).to({x:295.2,y:642.3},0).wait(1).to({x:293.5,y:653.05},0).wait(1).to({x:289.75,y:663.95},0).wait(1).to({x:283.6,y:675},0).wait(1).to({x:274.7,y:686.15},0).wait(1).to({x:262.55,y:697.5},0).wait(1).to({x:246.55,y:709.05},0).wait(1).to({x:225.95,y:720.85},0).wait(1).to({x:199.65,y:732.9},0).wait(1).to({x:166.2,y:745.35},0).wait(1).to({x:123.45,y:758.25},0).wait(1).to({x:67.9,y:771.8},0).to({_off:true},1).wait(14));

	// Layer_2_copy_copy
	this.instance_26 = new lib.Symbol2("synched",0);
	this.instance_26.setTransform(470.65,365.95,1,1,0,0,0,0.4,49.4);
	this.instance_26._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(61).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:429.4,y:330.4},0).wait(1).to({x:392.25,y:340.2},0).wait(1).to({x:360.9,y:349.65},0).wait(1).to({x:334.05,y:358.95},0).wait(1).to({x:310.75,y:368},0).wait(1).to({x:290.35,y:376.95},0).wait(1).to({x:272.35,y:385.85},0).wait(1).to({x:256.3,y:394.6},0).wait(1).to({x:242.05,y:403.3},0).wait(1).to({x:229.2,y:412},0).wait(1).to({x:217.65,y:420.6},0).wait(1).to({x:207.2,y:429.25},0).wait(1).to({x:197.7,y:437.8},0).wait(1).to({x:189,y:446.4},0).wait(1).to({x:181.05,y:455},0).wait(1).to({x:173.7,y:463.6},0).wait(1).to({x:166.85,y:472.2},0).wait(1).to({x:160.45,y:480.85},0).wait(1).to({x:154.45,y:489.5},0).wait(1).to({x:148.7,y:498.2},0).wait(1).to({x:143.2,y:506.95},0).wait(1).to({x:137.9,y:515.75},0).wait(1).to({x:132.65,y:524.55},0).wait(1).to({x:127.45,y:533.45},0).wait(1).to({x:122.25,y:542.4},0).wait(1).to({x:116.95,y:551.45},0).wait(1).to({x:111.5,y:560.55},0).wait(1).to({x:105.85,y:569.75},0).wait(1).to({x:99.9,y:579.05},0).wait(1).to({x:93.6,y:588.45},0).wait(1).to({x:86.85,y:598},0).wait(1).to({x:79.6,y:607.65},0).wait(1).to({x:71.75,y:617.45},0).wait(1).to({x:63.15,y:627.4},0).wait(1).to({x:53.75,y:637.55},0).wait(1).to({x:43.35,y:647.85},0).wait(1).to({x:31.8,y:658.45},0).wait(1).to({x:18.95,y:669.25},0).wait(1).to({x:4.5,y:680.35},0).wait(1).to({x:-11.7,y:691.8},0).wait(1).to({x:-30.2,y:703.6},0).wait(1).to({x:-51.3,y:715.9},0).wait(1).to({x:-75.75,y:728.75},0).wait(1).to({x:-104.3,y:742.35},0).wait(1).to({x:-138.25,y:756.8},0).wait(1).to({x:-179.7,y:772.55},0).to({_off:true},1).wait(42));

	// Layer_1_copy_copy
	this.instance_27 = new lib.Symbol1("synched",0);
	this.instance_27.setTransform(546.3,195.7,1,1,0,0,0,189.3,-123.2);
	this.instance_27._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(73).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:353.35,y:372.5},0).wait(1).to({x:341.55,y:408.75},0).wait(1).to({x:329.05,y:437.2},0).wait(1).to({x:315.95,y:459.45},0).wait(1).to({x:302.45,y:476.75},0).wait(1).to({x:288.6,y:489.95},0).wait(1).to({x:274.5,y:499.8},0).wait(1).to({x:260.2,y:506.85},0).wait(1).to({x:245.8,y:511.45},0).wait(1).to({x:231.3,y:514.05},0).wait(1).to({x:216.75,y:514.95},0).wait(1).to({x:202.2,y:514.4},0).wait(1).to({x:187.65,y:512.6},0).wait(1).to({x:173.15,y:509.85},0).wait(1).to({x:158.75,y:506.3},0).wait(1).to({x:144.4,y:502.1},0).wait(1).to({x:130.2,y:497.4},0).wait(1).to({x:116.15,y:492.4},0).wait(1).to({x:102.25,y:487.2},0).wait(1).to({x:88.6,y:482},0).wait(1).to({x:75.1,y:476.85},0).wait(1).to({x:61.9,y:471.95},0).wait(1).to({x:48.95,y:467.45},0).wait(1).to({x:36.3,y:463.45},0).wait(1).to({x:24,y:460.1},0).wait(1).to({x:12.05,y:457.55},0).wait(1).to({x:0.6,y:456},0).wait(1).to({x:-10.45,y:455.55},0).wait(1).to({x:-21.05,y:456.5},0).wait(1).to({x:-31.05,y:459},0).wait(1).to({x:-40.5,y:463.25},0).wait(1).to({x:-49.2,y:469.6},0).wait(1).to({x:-57.2,y:478.35},0).wait(1).to({x:-64.3,y:489.8},0).wait(1).to({x:-70.45,y:504.5},0).wait(1).to({x:-75.5,y:522.85},0).wait(1).to({x:-79.25,y:545.55},0).wait(1).to({x:-81.5,y:573.45},0).wait(1).to({x:-82,y:607.55},0).wait(1).to({x:-80.3,y:649.35},0).wait(1).to({x:-75.9,y:700.8},0).wait(1).to({x:-68,y:764.95},0).to({_off:true},1).wait(34));

	// Layer_4_copy
	this.instance_28 = new lib.Symbol3("synched",0);
	this.instance_28.setTransform(233.7,332.15,1,1,0,0,0,-10.1,33.5);
	this.instance_28._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(54).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:218.7,y:350.6},0).wait(1).to({x:192.45,y:392.35},0).wait(1).to({x:167.55,y:427.7},0).wait(1).to({x:143.9,y:457.5},0).wait(1).to({x:121.45,y:482.45},0).wait(1).to({x:100.05,y:503.15},0).wait(1).to({x:79.75,y:520.05},0).wait(1).to({x:60.45,y:533.55},0).wait(1).to({x:42.15,y:544.05},0).wait(1).to({x:24.8,y:551.85},0).wait(1).to({x:8.4,y:557.15},0).wait(1).to({x:-6.95,y:560.25},0).wait(1).to({x:-21.45,y:561.35},0).wait(1).to({x:-34.95,y:560.65},0).wait(1).to({x:-47.45,y:558.3},0).wait(1).to({x:-59,y:554.5},0).wait(1).to({x:-69.45,y:549.4},0).wait(1).to({x:-78.85,y:543.15},0).wait(1).to({x:-87.1,y:535.85},0).wait(1).to({x:-94.15,y:527.75},0).wait(1).to({x:-99.95,y:518.95},0).wait(1).to({x:-104.35,y:509.6},0).wait(1).to({x:-107.35,y:499.9},0).wait(1).to({x:-108.75,y:490},0).wait(1).to({x:-108.35,y:480.1},0).wait(1).to({x:-106.05,y:470.4},0).wait(1).to({x:-101.55,y:461.25},0).wait(1).to({x:-94.55,y:453},0).wait(1).to({x:-76.05,y:442.55},0).wait(1).to({x:-65.55,y:441.95},0).wait(1).to({x:-57.15,y:444.05},0).wait(1).to({x:-49.85,y:447.7},0).wait(1).to({x:-43.35,y:452.4},0).wait(1).to({x:-37.35,y:457.95},0).wait(1).to({x:-31.8,y:464.1},0).wait(1).to({x:-26.65,y:470.85},0).wait(1).to({x:-21.75,y:478.15},0).wait(1).to({x:-17.1,y:485.9},0).wait(1).to({x:-12.7,y:494.1},0).wait(1).to({x:-8.55,y:502.75},0).wait(1).to({x:-4.55,y:511.8},0).wait(1).to({x:-0.75,y:521.35},0).wait(1).to({x:2.8,y:531.3},0).wait(1).to({x:6.25,y:541.75},0).wait(1).to({x:9.55,y:552.75},0).wait(1).to({x:12.6,y:564.25},0).wait(1).to({x:15.5,y:576.35},0).wait(1).to({x:18.2,y:589.1},0).wait(1).to({x:20.7,y:602.65},0).wait(1).to({x:22.95,y:617.1},0).wait(1).to({x:24.9,y:632.7},0).wait(1).to({x:26.55,y:649.7},0).wait(1).to({x:27.75,y:668.7},0).wait(1).to({x:28.25,y:690.65},0).wait(1).to({x:27.6,y:718.15},0).wait(1).to({x:22.7,y:766.55},0).to({_off:true},1).wait(39));

	// Layer_3_copy
	this.instance_29 = new lib.Symbol4("synched",0);
	this.instance_29.setTransform(14.05,253.65,1,1,0,0,0,0.3,34.2);
	this.instance_29._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(68).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:115.5,y:301.75},0).wait(1).to({x:82.1,y:311.85},0).wait(1).to({x:56.2,y:321.8},0).wait(1).to({x:35.95,y:331.65},0).wait(1).to({x:20.25,y:341.4},0).wait(1).to({x:8.2,y:351.1},0).wait(1).to({x:-0.9,y:360.75},0).wait(1).to({x:-7.4,y:370.35},0).wait(1).to({x:-11.85,y:379.9},0).wait(1).to({x:-14.5,y:389.45},0).wait(1).to({x:-15.6,y:399},0).wait(1).to({x:-15.4,y:408.5},0).wait(1).to({x:-14.05,y:418.05},0).wait(1).to({x:-11.75,y:427.55},0).wait(1).to({x:-8.7,y:437.05},0).wait(1).to({x:-4.95,y:446.6},0).wait(1).to({x:-0.65,y:456.1},0).wait(1).to({x:4.05,y:465.65},0).wait(1).to({x:9.1,y:475.2},0).wait(1).to({x:14.4,y:484.8},0).wait(1).to({x:19.85,y:494.4},0).wait(1).to({x:25.3,y:504.05},0).wait(1).to({x:30.75,y:513.7},0).wait(1).to({x:36.05,y:523.4},0).wait(1).to({x:41.15,y:533.15},0).wait(1).to({x:45.9,y:542.9},0).wait(1).to({x:50.25,y:552.75},0).wait(1).to({x:54.15,y:562.6},0).wait(1).to({x:57.4,y:572.55},0).wait(1).to({x:59.9,y:582.5},0).wait(1).to({x:61.6,y:592.55},0).wait(1).to({x:62.3,y:602.7},0).wait(1).to({x:61.9,y:612.9},0).wait(1).to({x:60.2,y:623.2},0).wait(1).to({x:57,y:633.6},0).wait(1).to({x:52.1,y:644.1},0).wait(1).to({x:45.25,y:654.75},0).wait(1).to({x:36.2,y:665.5},0).wait(1).to({x:24.45,y:676.45},0).wait(1).to({x:9.65,y:687.55},0).wait(1).to({x:-8.8,y:698.9},0).wait(1).to({x:-31.65,y:710.5},0).wait(1).to({x:-59.9,y:722.4},0).wait(1).to({x:-94.9,y:734.7},0).wait(1).to({x:-138.75,y:747.5},0).wait(1).to({x:-194.75,y:761},0).to({_off:true},1).wait(35));

	// Layer_2_copy
	this.instance_30 = new lib.Symbol2("synched",0);
	this.instance_30.setTransform(132.3,394.2,1,1,0,0,0,0.4,49.4);
	this.instance_30._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(81).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:98.45,y:368.85},0).wait(1).to({x:69.05,y:386.3},0).wait(1).to({x:45.75,y:401.65},0).wait(1).to({x:27.05,y:415.35},0).wait(1).to({x:12.1,y:427.75},0).wait(1).to({x:0.2,y:439.1},0).wait(1).to({x:-9.3,y:449.6},0).wait(1).to({x:-16.65,y:459.35},0).wait(1).to({x:-22.2,y:468.5},0).wait(1).to({x:-26.25,y:477.15},0).wait(1).to({x:-28.95,y:485.3},0).wait(1).to({x:-30.5,y:493.05},0).wait(1).to({x:-31.05,y:500.45},0).wait(1).to({x:-30.75,y:507.6},0).wait(1).to({x:-29.7,y:514.45},0).wait(1).to({x:-28,y:521.1},0).wait(1).to({x:-25.7,y:527.6},0).wait(1).to({x:-23,y:533.9},0).wait(1).to({x:-19.85,y:540.05},0).wait(1).to({x:-16.4,y:546.15},0).wait(1).to({x:-12.7,y:552.15},0).wait(1).to({x:-8.8,y:558.15},0).wait(1).to({x:-4.8,y:564.05},0).wait(1).to({x:-0.75,y:570},0).wait(1).to({x:3.3,y:575.9},0).wait(1).to({x:7.25,y:581.9},0).wait(1).to({x:11.1,y:587.95},0).wait(1).to({x:14.75,y:594.1},0).wait(1).to({x:18.1,y:600.35},0).wait(1).to({x:21.1,y:606.7},0).wait(1).to({x:23.7,y:613.3},0).wait(1).to({x:25.8,y:620.05},0).wait(1).to({x:27.25,y:627.05},0).wait(1).to({x:27.95,y:634.35},0).wait(1).to({x:27.85,y:641.95},0).wait(1).to({x:26.8,y:649.95},0).wait(1).to({x:24.55,y:658.4},0).wait(1).to({x:20.95,y:667.35},0).wait(1).to({x:15.8,y:676.9},0).wait(1).to({x:8.8,y:687.15},0).wait(1).to({x:-0.4,y:698.2},0).wait(1).to({x:-12.3,y:710.3},0).wait(1).to({x:-27.55,y:723.7},0).wait(1).to({x:-47,y:738.6},0).wait(1).to({x:-71.95,y:755.65},0).wait(1).to({x:-104.45,y:775.5},0).to({_off:true},1).wait(22));

	// Layer_1_copy
	this.instance_31 = new lib.Symbol1("synched",0);
	this.instance_31.setTransform(339.7,317.7,1,1,0,0,0,189.3,-123.2);
	this.instance_31._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(63).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:154.3,y:460.05},0).wait(1).to({x:150.85,y:472},0).wait(1).to({x:147.1,y:483.9},0).wait(1).to({x:143,y:495.7},0).wait(1).to({x:138.65,y:507.4},0).wait(1).to({x:133.9,y:518.9},0).wait(1).to({x:128.8,y:530.3},0).wait(1).to({x:123.35,y:541.5},0).wait(1).to({x:117.45,y:552.5},0).wait(1).to({x:111.2,y:563.3},0).wait(1).to({x:104.45,y:573.8},0).wait(1).to({x:97.3,y:584},0).wait(1).to({x:89.7,y:593.9},0).wait(1).to({x:81.6,y:603.4},0).wait(1).to({x:73,y:612.45},0).wait(1).to({x:64,y:621.05},0).wait(1).to({x:54.55,y:629.15},0).wait(1).to({x:44.6,y:636.75},0).wait(1).to({x:34.3,y:643.75},0).wait(1).to({x:23.6,y:650.15},0).wait(1).to({x:12.55,y:655.95},0).wait(1).to({x:1.25,y:661.15},0).wait(1).to({x:-10.35,y:665.75},0).wait(1).to({x:-22.15,y:669.75},0).wait(1).to({x:-34.1,y:673.25},0).wait(1).to({x:-46.2,y:676.35},0).wait(1).to({x:-58.4,y:679.15},0).wait(1).to({x:-70.5,y:682.05},0).wait(1).to({x:-82.7,y:684.7},0).wait(1).to({x:-94.9,y:687.1},0).wait(1).to({x:-107.15,y:689.55},0).wait(1).to({x:-119.3,y:692.25},0).wait(1).to({x:-131.4,y:695.45},0).wait(1).to({x:-143.2,y:699.5},0).wait(1).to({x:-154.4,y:704.9},0).wait(1).to({x:-164.2,y:712.55},0).wait(1).to({x:-170.95,y:722.95},0).wait(1).to({x:-173.1,y:735.15},0).wait(1).to({x:-171.95,y:747.55},0).wait(1).to({x:-169.75,y:759.85},0).wait(1).to({x:-166.75,y:771.95},0).wait(1).to({x:-162.95,y:783.85},0).wait(1).to({x:-158.5,y:795.45},0).wait(1).to({x:-153.6,y:806.95},0).wait(1).to({x:-148.85,y:818.5},0).wait(1).to({x:-145.3,y:830.45},0).to({_off:true},1).wait(40));

	// Layer_4_copy
	this.instance_32 = new lib.Symbol3("synched",0);
	this.instance_32.setTransform(160.2,389.2,1,1,0,0,0,-10.1,33.5);
	this.instance_32._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(30).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:145.55,y:407.35},0).wait(1).to({x:120.3,y:448.35},0).wait(1).to({x:96.9,y:482.5},0).wait(1).to({x:75.2,y:510.8},0).wait(1).to({x:55.05,y:533.95},0).wait(1).to({x:36.3,y:552.65},0).wait(1).to({x:18.85,y:567.3},0).wait(1).to({x:2.7,y:578.45},0).wait(1).to({x:-12.35,y:586.4},0).wait(1).to({x:-26.3,y:591.55},0).wait(1).to({x:-39.2,y:594.15},0).wait(1).to({x:-51.05,y:594.45},0).wait(1).to({x:-61.85,y:592.75},0).wait(1).to({x:-71.7,y:589.15},0).wait(1).to({x:-80.55,y:584},0).wait(1).to({x:-88.4,y:577.35},0).wait(1).to({x:-95.3,y:569.45},0).wait(1).to({x:-101.15,y:560.45},0).wait(1).to({x:-106,y:550.55},0).wait(1).to({x:-109.8,y:539.9},0).wait(1).to({x:-112.5,y:528.7},0).wait(1).to({x:-114.1,y:517.15},0).wait(1).to({x:-114.45,y:505.4},0).wait(1).to({x:-113.55,y:493.7},0).wait(1).to({x:-111.2,y:482.3},0).wait(1).to({x:-107.4,y:471.45},0).wait(1).to({x:-101.9,y:461.55},0).wait(1).to({x:-94.55,y:453},0).wait(1).to({x:-75.05,y:439.95},0).wait(1).to({x:-63.65,y:436.35},0).wait(1).to({x:-54.65,y:435.5},0).wait(1).to({x:-46.95,y:436.3},0).wait(1).to({x:-40.25,y:438.25},0).wait(1).to({x:-34.35,y:441.2},0).wait(1).to({x:-29.1,y:444.95},0).wait(1).to({x:-24.4,y:449.4},0).wait(1).to({x:-20.3,y:454.6},0).wait(1).to({x:-16.65,y:460.45},0).wait(1).to({x:-13.6,y:466.95},0).wait(1).to({x:-11,y:474.15},0).wait(1).to({x:-9,y:482.05},0).wait(1).to({x:-7.5,y:490.7},0).wait(1).to({x:-6.6,y:500.15},0).wait(1).to({x:-6.35,y:510.45},0).wait(1).to({x:-6.85,y:521.7},0).wait(1).to({x:-8.1,y:534},0).wait(1).to({x:-10.3,y:547.6},0).wait(1).to({x:-13.6,y:562.7},0).wait(1).to({x:-18.2,y:579.6},0).wait(1).to({x:-24.55,y:598.9},0).wait(1).to({x:-33.3,y:621.45},0).wait(1).to({x:-45.65,y:648.95},0).wait(1).to({x:-64.65,y:685.65},0).wait(1).to({x:-108.6,y:756.7},0).to({_off:true},1).wait(65));

	// Layer_3_copy
	this.instance_33 = new lib.Symbol4("synched",0);
	this.instance_33.setTransform(26.95,315.3,1,1,0,0,0,0.3,34.2);
	this.instance_33._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(69).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:128.55,y:363.25},0).wait(1).to({x:96,y:373},0).wait(1).to({x:71.85,y:382.35},0).wait(1).to({x:54.2,y:391.45},0).wait(1).to({x:41.9,y:400.35},0).wait(1).to({x:33.95,y:409.05},0).wait(1).to({x:29.65,y:417.6},0).wait(1).to({x:28.4,y:426.05},0).wait(1).to({x:29.75,y:434.45},0).wait(1).to({x:33.25,y:442.75},0).wait(1).to({x:38.65,y:450.95},0).wait(1).to({x:45.65,y:459.15},0).wait(1).to({x:53.95,y:467.3},0).wait(1).to({x:63.4,y:475.4},0).wait(1).to({x:73.75,y:483.55},0).wait(1).to({x:84.85,y:491.65},0).wait(1).to({x:96.5,y:499.75},0).wait(1).to({x:108.55,y:507.85},0).wait(1).to({x:120.9,y:516},0).wait(1).to({x:133.35,y:524.15},0).wait(1).to({x:145.7,y:532.35},0).wait(1).to({x:158,y:540.6},0).wait(1).to({x:169.95,y:548.9},0).wait(1).to({x:181.45,y:557.25},0).wait(1).to({x:192.35,y:565.65},0).wait(1).to({x:202.5,y:574.15},0).wait(1).to({x:211.7,y:582.75},0).wait(1).to({x:219.85,y:591.45},0).wait(1).to({x:226.65,y:600.2},0).wait(1).to({x:231.95,y:609.15},0).wait(1).to({x:235.5,y:618.2},0).wait(1).to({x:237.05,y:627.45},0).wait(1).to({x:236.25,y:636.85},0).wait(1).to({x:232.75,y:646.45},0).wait(1).to({x:226.05,y:656.3},0).wait(1).to({x:215.75,y:666.45},0).wait(1).to({x:201.1,y:676.9},0).wait(1).to({x:181.3,y:687.7},0).wait(1).to({x:155.25,y:698.95},0).wait(1).to({x:121.65,y:710.75},0).wait(1).to({x:78.35,y:723.25},0).wait(1).to({x:22.4,y:736.65},0).to({_off:true},1).wait(38));

	// Layer_2_copy
	this.instance_34 = new lib.Symbol2("synched",0);
	this.instance_34.setTransform(43.75,370.2,1,1,0,0,0,0.4,49.4);
	this.instance_34._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(25).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:4.15,y:334.65},0).wait(1).to({x:-28.35,y:344.3},0).wait(1).to({x:-52.45,y:353.6},0).wait(1).to({x:-69.9,y:362.65},0).wait(1).to({x:-82,y:371.45},0).wait(1).to({x:-89.65,y:380.1},0).wait(1).to({x:-93.55,y:388.55},0).wait(1).to({x:-94.3,y:396.95},0).wait(1).to({x:-92.35,y:405.25},0).wait(1).to({x:-88.05,y:413.5},0).wait(1).to({x:-81.8,y:421.7},0).wait(1).to({x:-73.85,y:429.85},0).wait(1).to({x:-64.4,y:438},0).wait(1).to({x:-53.7,y:446.15},0).wait(1).to({x:-41.95,y:454.25},0).wait(1).to({x:-29.3,y:462.4},0).wait(1).to({x:-15.9,y:470.6},0).wait(1).to({x:-1.9,y:478.8},0).wait(1).to({x:12.45,y:487.05},0).wait(1).to({x:27.2,y:495.35},0).wait(1).to({x:42.1,y:503.75},0).wait(1).to({x:57.05,y:512.2},0).wait(1).to({x:71.95,y:520.7},0).wait(1).to({x:86.6,y:529.35},0).wait(1).to({x:100.95,y:538.1},0).wait(1).to({x:114.8,y:546.95},0).wait(1).to({x:128,y:555.95},0).wait(1).to({x:140.45,y:565.05},0).wait(1).to({x:151.95,y:574.4},0).wait(1).to({x:162.3,y:583.85},0).wait(1).to({x:171.3,y:593.55},0).wait(1).to({x:178.75,y:603.5},0).wait(1).to({x:184.3,y:613.7},0).wait(1).to({x:187.75,y:624.15},0).wait(1).to({x:188.65,y:635},0).wait(1).to({x:186.6,y:646.2},0).wait(1).to({x:181,y:657.85},0).wait(1).to({x:171.2,y:670},0).wait(1).to({x:156.3,y:682.8},0).wait(1).to({x:135.05,y:696.35},0).wait(1).to({x:105.8,y:710.9},0).wait(1).to({x:66.1,y:726.65},0).to({_off:true},1).wait(82));

	// Layer_1_copy
	this.instance_35 = new lib.Symbol1("synched",0);
	this.instance_35.setTransform(453.75,332.75,1,1,0,0,0,7,7.9);
	this.instance_35._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(19).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:434.2,y:335.9},0).wait(1).to({x:418.1,y:348.75},0).wait(1).to({x:406.95,y:366.4},0).wait(1).to({x:394.65,y:383.3},0).wait(1).to({x:381.45,y:399.5},0).wait(1).to({x:367.15,y:414.7},0).wait(1).to({x:350.4,y:427.05},0).wait(1).to({x:330.55,y:433.55},0).wait(1).to({x:310.3,y:438.65},0).wait(1).to({x:289.65,y:441.75},0).wait(1).to({x:268.8,y:441.45},0).wait(1).to({x:248,y:439.5},0).wait(1).to({x:227.3,y:436.5},0).wait(1).to({x:206.7,y:432.9},0).wait(1).to({x:186.15,y:429.15},0).wait(1).to({x:165.6,y:425.35},0).wait(1).to({x:145,y:421.85},0).wait(1).to({x:124.3,y:419.05},0).wait(1).to({x:103.55,y:416.7},0).wait(1).to({x:82.65,y:416.1},0).wait(1).to({x:61.75,y:416.65},0).wait(1).to({x:40.9,y:417.85},0).wait(1).to({x:20.1,y:419.9},0).wait(1).to({x:-0.45,y:423.4},0).wait(1).to({x:-20.3,y:429.85},0).wait(1).to({x:-39.65,y:437.8},0).wait(1).to({x:-58.6,y:446.55},0).wait(1).to({x:-77.15,y:456.2},0).wait(1).to({x:-95.15,y:466.8},0).wait(1).to({x:-112.2,y:478.85},0).wait(1).to({x:-119.95,y:498.05},0).wait(1).to({x:-122.65,y:518.75},0).wait(1).to({x:-122.55,y:539.65},0).wait(1).to({x:-120.3,y:560.4},0).wait(1).to({x:-115.8,y:580.8},0).wait(1).to({x:-103.9,y:597.85},0).wait(1).to({x:-88.8,y:612.3},0).wait(1).to({x:-72.6,y:625.45},0).wait(1).to({x:-55.65,y:637.7},0).wait(1).to({x:-38.2,y:649.25},0).wait(1).to({x:-20.35,y:660.1},0).wait(1).to({x:-2,y:670.05},0).to({_off:true},1).wait(88));

	// Layer_2_copy_copy
	this.instance_36 = new lib.Symbol2("synched",0);
	this.instance_36.setTransform(180.7,329.8,1,1,0,0,0,-16,45.5);
	this.instance_36._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(38).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:200,y:340.7},0).wait(1).to({x:195.75,y:384},0).wait(1).to({x:188.75,y:419.2},0).wait(1).to({x:179.55,y:447.55},0).wait(1).to({x:168.5,y:469.95},0).wait(1).to({x:155.9,y:487.1},0).wait(1).to({x:142.1,y:499.7},0).wait(1).to({x:127.3,y:508.25},0).wait(1).to({x:111.75,y:513.3},0).wait(1).to({x:95.65,y:515.15},0).wait(1).to({x:79.1,y:514.25},0).wait(1).to({x:62.4,y:510.9},0).wait(1).to({x:45.65,y:505.4},0).wait(1).to({x:28.95,y:498},0).wait(1).to({x:12.6,y:489.05},0).wait(1).to({x:-3.3,y:478.7},0).wait(1).to({x:-18.65,y:467.25},0).wait(1).to({x:-33.2,y:454.95},0).wait(1).to({x:-46.8,y:442.05},0).wait(1).to({x:-59.25,y:428.75},0).wait(1).to({x:-70.25,y:415.35},0).wait(1).to({x:-79.65,y:402.1},0).wait(1).to({x:-87.15,y:389.35},0).wait(1).to({x:-92.35,y:377.4},0).wait(1).to({x:-94.9,y:366.7},0).wait(1).to({x:-94.35,y:357.65},0).wait(1).to({x:-90.05,y:350.85},0).wait(1).to({x:-81.4,y:346.95},0).wait(1).to({x:-38.25,y:344.45},0).wait(1).to({x:-10.15,y:347.65},0).wait(1).to({x:13.9,y:352.75},0).wait(1).to({x:35.85,y:359.05},0).wait(1).to({x:56.4,y:366.25},0).wait(1).to({x:76.05,y:374.2},0).wait(1).to({x:94.95,y:382.9},0).wait(1).to({x:113.3,y:392.3},0).wait(1).to({x:131.25,y:402.35},0).wait(1).to({x:148.85,y:413.1},0).wait(1).to({x:166.15,y:424.6},0).wait(1).to({x:183.25,y:436.8},0).wait(1).to({x:200.2,y:449.85},0).wait(1).to({x:217,y:463.8},0).wait(1).to({x:233.75,y:478.75},0).wait(1).to({x:250.45,y:494.8},0).wait(1).to({x:267.15,y:512.2},0).wait(1).to({x:284,y:531.2},0).wait(1).to({x:300.95,y:552.1},0).wait(1).to({x:318.2,y:575.55},0).wait(1).to({x:335.9,y:602.5},0).wait(1).to({x:354.45,y:634.75},0).wait(1).to({x:374.6,y:676.85},0).wait(1).to({x:401.25,y:755.05},0).to({_off:true},1).wait(59));

	// Layer_4_copy
	this.instance_37 = new lib.Symbol3("synched",0);
	this.instance_37.setTransform(405.95,373.45,1,1,0,0,0,-10.1,33.5);
	this.instance_37._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(22).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:390.6,y:391.75},0).wait(1).to({x:363.35,y:433.05},0).wait(1).to({x:336.95,y:467.7},0).wait(1).to({x:311.35,y:496.6},0).wait(1).to({x:286.55,y:520.5},0).wait(1).to({x:262.55,y:539.95},0).wait(1).to({x:239.4,y:555.55},0).wait(1).to({x:217,y:567.7},0).wait(1).to({x:195.4,y:576.7},0).wait(1).to({x:174.65,y:582.9},0).wait(1).to({x:154.75,y:586.65},0).wait(1).to({x:135.7,y:588.1},0).wait(1).to({x:117.55,y:587.5},0).wait(1).to({x:100.4,y:585.1},0).wait(1).to({x:84.2,y:581.1},0).wait(1).to({x:69.05,y:575.6},0).wait(1).to({x:54.95,y:568.85},0).wait(1).to({x:42.05,y:561},0).wait(1).to({x:30.4,y:552.2},0).wait(1).to({x:20.05,y:542.6},0).wait(1).to({x:11.2,y:532.35},0).wait(1).to({x:3.85,y:521.7},0).wait(1).to({x:-1.65,y:510.8},0).wait(1).to({x:-5.35,y:499.8},0).wait(1).to({x:-6.95,y:489.05},0).wait(1).to({x:-6.15,y:478.7},0).wait(1).to({x:-2.65,y:469.1},0).wait(1).to({x:4,y:460.65},0).wait(1).to({x:25.2,y:447.6},0).wait(1).to({x:39.35,y:443.55},0).wait(1).to({x:51.5,y:442.1},0).wait(1).to({x:62.45},0).wait(1).to({x:72.55,y:443.25},0).wait(1).to({x:82,y:445.2},0).wait(1).to({x:90.9,y:447.9},0).wait(1).to({x:99.25,y:451.25},0).wait(1).to({x:107.2,y:455.25},0).wait(1).to({x:114.65,y:459.8},0).wait(1).to({x:121.7,y:464.9},0).wait(1).to({x:128.3,y:470.6},0).wait(1).to({x:134.45,y:476.85},0).wait(1).to({x:140.15,y:483.75},0).wait(1).to({x:145.4,y:491.25},0).wait(1).to({x:150.15,y:499.4},0).wait(1).to({x:154.3,y:508.35},0).wait(1).to({x:157.9,y:518.05},0).wait(1).to({x:160.8,y:528.6},0).wait(1).to({x:162.95,y:540.25},0).wait(1).to({x:164.2,y:553},0).wait(1).to({x:164.45,y:567.25},0).wait(1).to({x:163.35,y:583.2},0).wait(1).to({x:160.55,y:601.4},0).wait(1).to({x:155.45,y:622.75},0).wait(1).to({x:146.8,y:648.8},0).wait(1).to({x:131.55,y:683.75},0).wait(1).to({x:91.25,y:752.4},0).to({_off:true},1).wait(71));

	// Layer_3_copy
	this.instance_38 = new lib.Symbol4("synched",0);
	this.instance_38.setTransform(140.2,239.7,1,1,0,0,0,0.3,34.2);
	this.instance_38._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(7).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:241.4,y:287.9},0).wait(1).to({x:207.6,y:298.2},0).wait(1).to({x:181.05,y:308.45},0).wait(1).to({x:160.05,y:318.7},0).wait(1).to({x:143.5,y:328.9},0).wait(1).to({x:130.45,y:339.05},0).wait(1).to({x:120.3,y:349.2},0).wait(1).to({x:112.6,y:359.35},0).wait(1).to({x:107,y:369.5},0).wait(1).to({x:103.1,y:379.65},0).wait(1).to({x:100.7,y:389.8},0).wait(1).to({x:99.6,y:399.95},0).wait(1).to({y:410.15},0).wait(1).to({x:100.5,y:420.3},0).wait(1).to({x:102.15,y:430.5},0).wait(1).to({x:104.45,y:440.75},0).wait(1).to({x:107.3,y:450.95},0).wait(1).to({x:110.6,y:461.2},0).wait(1).to({x:114.2,y:471.5},0).wait(1).to({x:118,y:481.8},0).wait(1).to({x:121.95,y:492.1},0).wait(1).to({x:125.95,y:502.45},0).wait(1).to({x:129.9,y:512.85},0).wait(1).to({x:133.7,y:523.25},0).wait(1).to({x:137.3,y:533.7},0).wait(1).to({x:140.6,y:544.2},0).wait(1).to({x:143.5,y:554.75},0).wait(1).to({x:145.85,y:565.3},0).wait(1).to({x:147.65,y:575.95},0).wait(1).to({x:148.75,y:586.6},0).wait(1).to({x:149,y:597.35},0).wait(1).to({x:148.3,y:608.15},0).wait(1).to({x:146.5,y:619.05},0).wait(1).to({x:143.5,y:630},0).wait(1).to({x:139,y:641.05},0).wait(1).to({x:132.8,y:652.15},0).wait(1).to({x:124.75,y:663.4},0).wait(1).to({x:114.45,y:674.75},0).wait(1).to({x:101.6,y:686.2},0).wait(1).to({x:85.7,y:697.85},0).wait(1).to({x:66.25,y:709.7},0).wait(1).to({x:42.5,y:721.7},0).wait(1).to({x:13.5,y:734},0).wait(1).to({x:-22.15,y:746.6},0).wait(1).to({x:-66.45,y:759.6},0).wait(1).to({x:-122.6,y:773.2},0).to({_off:true},1).wait(96));

	// Layer_2_copy
	this.instance_39 = new lib.Symbol2("synched",0);
	this.instance_39.setTransform(-21.85,241.5,1,1,0,0,0,0.4,49.4);
	this.instance_39._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(60).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:-61.3,y:206.35},0).wait(1).to({x:-93.85,y:217.2},0).wait(1).to({x:-118.55,y:228.15},0).wait(1).to({x:-137.2,y:239.25},0).wait(1).to({x:-151.05,y:250.45},0).wait(1).to({x:-161.05,y:261.75},0).wait(1).to({x:-167.75,y:273.15},0).wait(1).to({x:-171.8,y:284.6},0).wait(1).to({x:-173.5,y:296.15},0).wait(1).to({x:-173.25,y:307.75},0).wait(1).to({x:-171.3,y:319.4},0).wait(1).to({x:-167.85,y:331.15},0).wait(1).to({x:-163.15,y:342.9},0).wait(1).to({x:-157.3,y:354.75},0).wait(1).to({x:-150.55,y:366.65},0).wait(1).to({x:-142.95,y:378.6},0).wait(1).to({x:-134.65,y:390.6},0).wait(1).to({x:-125.8,y:402.7},0).wait(1).to({x:-116.4,y:414.8},0).wait(1).to({x:-106.65,y:426.95},0).wait(1).to({x:-96.6,y:439.2},0).wait(1).to({x:-86.35,y:451.45},0).wait(1).to({x:-75.95,y:463.8},0).wait(1).to({x:-65.55,y:476.2},0).wait(1).to({x:-55.15,y:488.65},0).wait(1).to({x:-44.9,y:501.2},0).wait(1).to({x:-34.85,y:513.8},0).wait(1).to({x:-25.15,y:526.45},0).wait(1).to({x:-15.8,y:539.15},0).wait(1).to({x:-7,y:551.95},0).wait(1).to({x:1.25,y:564.85},0).wait(1).to({x:8.7,y:577.8},0).wait(1).to({x:15.35,y:590.85},0).wait(1).to({x:20.95,y:604},0).wait(1).to({x:25.45,y:617.25},0).wait(1).to({x:28.55,y:630.65},0).wait(1).to({x:30.1,y:644.1},0).wait(1).to({x:29.8,y:657.75},0).wait(1).to({x:27.35,y:671.55},0).wait(1).to({x:22.35,y:685.5},0).wait(1).to({x:14.35,y:699.7},0).wait(1).to({x:2.7,y:714.1},0).wait(1).to({x:-13.55,y:728.8},0).wait(1).to({x:-35.45,y:743.85},0).wait(1).to({x:-64.85,y:759.35},0).wait(1).to({x:-104.5,y:775.5},0).to({_off:true},1).wait(43));

	// Layer_1_copy
	this.instance_40 = new lib.Symbol1("synched",0);
	this.instance_40.setTransform(412.7,158.1,1,1,0,0,0,189.3,-123.2);
	this.instance_40._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_40).wait(23).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:220.9,y:334.95},0).wait(1).to({x:212.15,y:371.2},0).wait(1).to({x:204.15,y:399.65},0).wait(1).to({x:196.7,y:421.95},0).wait(1).to({x:189.8,y:439.25},0).wait(1).to({x:183.25,y:452.55},0).wait(1).to({x:177.15,y:462.45},0).wait(1).to({x:171.4,y:469.5},0).wait(1).to({x:166,y:474.15},0).wait(1).to({x:160.85,y:476.8},0).wait(1).to({x:156.05,y:477.75},0).wait(1).to({x:151.5,y:477.25},0).wait(1).to({x:147.2,y:475.55},0).wait(1).to({x:143.2,y:472.85},0).wait(1).to({x:139.4,y:469.35},0).wait(1).to({x:135.85,y:465.2},0).wait(1).to({x:132.6,y:460.6},0).wait(1).to({x:129.55,y:455.65},0).wait(1).to({x:126.7,y:450.55},0).wait(1).to({x:124.15,y:445.4},0).wait(1).to({x:121.85,y:440.3},0).wait(1).to({x:119.75,y:435.5},0).wait(1).to({x:117.95,y:431.05},0).wait(1).to({x:116.35,y:427.1},0).wait(1).to({x:115.1,y:423.8},0).wait(1).to({x:114.05,y:421.3},0).wait(1).to({x:113.35,y:419.8},0).wait(1).to({x:112.9,y:419.45},0).wait(1).to({x:112.8,y:420.45},0).wait(1).to({x:113.05,y:423},0).wait(1).to({x:113.65,y:427.35},0).wait(1).to({x:114.6,y:433.75},0).wait(1).to({x:116.05,y:442.55},0).wait(1).to({x:117.9,y:454.05},0).wait(1).to({x:120.25,y:468.75},0).wait(1).to({x:123.2,y:487.15},0).wait(1).to({x:126.8,y:509.95},0).wait(1).to({x:131.1,y:537.85},0).wait(1).to({x:136.3,y:572},0).wait(1).to({x:142.5,y:613.85},0).wait(1).to({x:149.95,y:665.3},0).wait(1).to({x:159.05,y:729.45},0).to({_off:true},1).wait(84));

	// Layer_4
	this.instance_41 = new lib.Symbol3("synched",0);
	this.instance_41.setTransform(175.8,340,1,1,0,0,0,-10.1,33.5);
	this.instance_41._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_41).wait(17).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:161.1,y:358.4},0).wait(1).to({x:135.6,y:400.05},0).wait(1).to({x:111.9,y:435.25},0).wait(1).to({x:89.8,y:464.8},0).wait(1).to({x:69.15,y:489.55},0).wait(1).to({x:49.85,y:509.95},0).wait(1).to({x:31.8,y:526.55},0).wait(1).to({x:14.9,y:539.75},0).wait(1).to({x:-0.8,y:549.9},0).wait(1).to({x:-15.45,y:557.3},0).wait(1).to({x:-29.05,y:562.25},0).wait(1).to({x:-41.7,y:565},0).wait(1).to({x:-53.3,y:565.7},0).wait(1).to({x:-63.9,y:564.6},0).wait(1).to({x:-73.55,y:561.85},0).wait(1).to({x:-82.15,y:557.65},0).wait(1).to({x:-89.8,y:552.15},0).wait(1).to({x:-96.4,y:545.5},0).wait(1).to({x:-102,y:537.9},0).wait(1).to({x:-106.5,y:529.45},0).wait(1).to({x:-109.85,y:520.3},0).wait(1).to({x:-112.05,y:510.65},0).wait(1).to({x:-112.95,y:500.65},0).wait(1).to({x:-112.5,y:490.5},0).wait(1).to({x:-110.6,y:480.4},0).wait(1).to({x:-107.1,y:470.55},0).wait(1).to({x:-101.85,y:461.3},0).wait(1).to({x:-94.55,y:453},0).wait(1).to({x:-72.3,y:440.35},0).wait(1).to({x:-56.85,y:436.85},0).wait(1).to({x:-43.35,y:436},0).wait(1).to({x:-30.95,y:436.65},0).wait(1).to({x:-19.35,y:438.4},0).wait(1).to({x:-8.4,y:441},0).wait(1).to({x:2,y:444.35},0).wait(1).to({x:11.85,y:448.4},0).wait(1).to({x:21.3,y:453},0).wait(1).to({x:30.3,y:458.2},0).wait(1).to({x:38.9,y:464},0).wait(1).to({x:47.05,y:470.35},0).wait(1).to({x:54.75,y:477.3},0).wait(1).to({x:62,y:484.85},0).wait(1).to({x:68.8,y:493},0).wait(1).to({x:75.05,y:501.85},0).wait(1).to({x:80.8,y:511.4},0).wait(1).to({x:85.95,y:521.8},0).wait(1).to({x:90.4,y:533.05},0).wait(1).to({x:94.05,y:545.3},0).wait(1).to({x:96.85,y:558.75},0).wait(1).to({x:98.6,y:573.6},0).wait(1).to({x:99,y:590.2},0).wait(1).to({x:97.7,y:609.05},0).wait(1).to({x:94,y:631},0).wait(1).to({x:86.75,y:657.7},0).wait(1).to({x:72.85,y:693.2},0).wait(1).to({x:33.5,y:762.25},0).to({_off:true},1).wait(76));

	// Layer_3
	this.instance_42 = new lib.Symbol4("synched",0);
	this.instance_42.setTransform(-35.1,286.85,1,1,0,0,0,0.3,34.2);
	this.instance_42._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(13).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:92.75,y:327.1},0).wait(1).to({x:82.35,y:330.9},0).wait(1).to({x:76.9,y:335.65},0).wait(1).to({x:75.25,y:341.2},0).wait(1).to({x:76.5,y:347.4},0).wait(1).to({x:80.05,y:354.1},0).wait(1).to({x:85.55,y:361.25},0).wait(1).to({x:92.55,y:368.8},0).wait(1).to({x:100.8,y:376.7},0).wait(1).to({x:110.15,y:384.85},0).wait(1).to({x:120.3,y:393.3},0).wait(1).to({x:131.2,y:402},0).wait(1).to({x:142.65,y:410.95},0).wait(1).to({x:154.45,y:420.05},0).wait(1).to({x:166.65,y:429.4},0).wait(1).to({x:179.1,y:438.9},0).wait(1).to({x:191.7,y:448.55},0).wait(1).to({x:204.35,y:458.4},0).wait(1).to({x:216.95,y:468.35},0).wait(1).to({x:229.45,y:478.45},0).wait(1).to({x:241.75,y:488.7},0).wait(1).to({x:253.85,y:499.1},0).wait(1).to({x:265.6,y:509.6},0).wait(1).to({x:276.9,y:520.25},0).wait(1).to({x:287.75,y:530.95},0).wait(1).to({x:298,y:541.8},0).wait(1).to({x:307.65,y:552.8},0).wait(1).to({x:316.5,y:563.85},0).wait(1).to({x:324.5,y:575.05},0).wait(1).to({x:331.6,y:586.3},0).wait(1).to({x:337.6,y:597.7},0).wait(1).to({x:342.4,y:609.2},0).wait(1).to({x:345.85,y:620.8},0).wait(1).to({x:347.8,y:632.5},0).wait(1).to({x:348.05,y:644.35},0).wait(1).to({x:346.4,y:656.25},0).wait(1).to({x:342.55,y:668.3},0).wait(1).to({x:336.2,y:680.45},0).wait(1).to({x:327.05,y:692.75},0).wait(1).to({x:314.55,y:705.15},0).wait(1).to({x:298.1,y:717.75},0).wait(1).to({x:277.05,y:730.45},0).wait(1).to({x:250.3,y:743.4},0).wait(1).to({x:216.4,y:756.5},0).wait(1).to({x:173.3,y:769.9},0).wait(1).to({x:117.65,y:783.65},0).to({_off:true},1).wait(90));

	// Layer_2
	this.instance_43 = new lib.Symbol2("synched",0);
	this.instance_43.setTransform(77.25,362.5,1,1,0,0,0,0.4,49.4);
	this.instance_43._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_43).wait(7).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:38.3,y:327.4},0).wait(1).to({x:7.25,y:338.35},0).wait(1).to({x:-15.3,y:349.55},0).wait(1).to({x:-31.35,y:360.85},0).wait(1).to({x:-42.2,y:372.35},0).wait(1).to({x:-48.8,y:384},0).wait(1).to({x:-51.95,y:395.7},0).wait(1).to({x:-52.15,y:407.55},0).wait(1).to({x:-49.85,y:419.45},0).wait(1).to({x:-45.45,y:431.45},0).wait(1).to({x:-39.15,y:443.5},0).wait(1).to({x:-31.3,y:455.65},0).wait(1).to({x:-22.05,y:467.9},0).wait(1).to({x:-11.6,y:480.15},0).wait(1).to({x:-0.1,y:492.5},0).wait(1).to({x:12.2,y:504.9},0).wait(1).to({x:25.35,y:517.35},0).wait(1).to({x:39.1,y:529.9},0).wait(1).to({x:53.35,y:542.45},0).wait(1).to({x:68.05,y:555.1},0).wait(1).to({x:83.1,y:567.8},0).wait(1).to({x:98.3,y:580.55},0).wait(1).to({x:113.7,y:593.35},0).wait(1).to({x:129.1,y:606.25},0).wait(1).to({x:144.45,y:619.15},0).wait(1).to({x:159.65,y:632.15},0).wait(1).to({x:174.65,y:645.2},0).wait(1).to({x:189.3,y:658.3},0).wait(1).to({x:203.5,y:671.5},0).wait(1).to({x:217.15,y:684.75},0).wait(1).to({x:230.15,y:698.1},0).wait(1).to({x:242.35,y:711.5},0).wait(1).to({x:253.6,y:725},0).wait(1).to({x:263.8,y:738.55},0).wait(1).to({x:272.7,y:752.25},0).wait(1).to({x:280.15,y:766},0).wait(1).to({x:285.85,y:779.9},0).wait(1).to({x:289.55,y:793.9},0).wait(1).to({x:290.95,y:808.05},0).wait(1).to({x:289.55,y:822.4},0).wait(1).to({x:284.85,y:836.85},0).wait(1).to({x:276.15,y:851.55},0).wait(1).to({x:262.55,y:866.5},0).wait(1).to({x:242.75,y:881.75},0).wait(1).to({x:214.85,y:897.4},0).wait(1).to({x:175.8,y:913.6},0).to({_off:true},1).wait(96));

	// Layer_1
	this.instance_44 = new lib.Symbol1("synched",0);
	this.instance_44.setTransform(524.7,177.9,1,1,0,0,0,189.3,-123.2);
	this.instance_44._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_44).wait(4).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:324.1,y:375.65},0).wait(1).to({x:310.2,y:429.75},0).wait(1).to({x:299.5,y:474.1},0).wait(1).to({x:291.25,y:510.95},0).wait(1).to({x:284.9,y:541.8},0).wait(1).to({x:280.2,y:567.65},0).wait(1).to({x:276.75,y:589.45},0).wait(1).to({x:274.4,y:607.7},0).wait(1).to({x:272.95,y:622.95},0).wait(1).to({x:272.25,y:635.6},0).wait(1).to({y:646},0).wait(1).to({x:272.8,y:654.35},0).wait(1).to({x:273.85,y:660.9},0).wait(1).to({x:275.3,y:665.95},0).wait(1).to({x:277.05,y:669.55},0).wait(1).to({x:279.15,y:671.95},0).wait(1).to({x:281.45,y:673.2},0).wait(1).to({x:283.95,y:673.5},0).wait(1).to({x:286.6,y:672.95},0).wait(1).to({x:289.3,y:671.65},0).wait(1).to({x:292.1,y:669.7},0).wait(1).to({x:294.95,y:667.15},0).wait(1).to({x:297.75,y:664.15},0).wait(1).to({x:300.5,y:660.75},0).wait(1).to({x:303.1,y:657.05},0).wait(1).to({x:305.65,y:653.15},0).wait(1).to({x:307.95,y:649.1},0).wait(1).to({x:310.1,y:645},0).wait(1).to({x:311.95,y:640.95},0).wait(1).to({x:313.45,y:637},0).wait(1).to({x:314.65,y:633.25},0).wait(1).to({x:315.4,y:629.85},0).wait(1).to({x:315.65,y:626.9},0).wait(1).to({x:315.4,y:624.5},0).wait(1).to({x:314.45,y:622.75},0).wait(1).to({x:312.8,y:621.9},0).wait(1).to({x:310.25,y:622.1},0).wait(1).to({x:306.8,y:623.5},0).wait(1).to({x:302.15,y:626.4},0).wait(1).to({x:296.2,y:631.15},0).wait(1).to({x:288.7,y:638.1},0).wait(1).to({x:279.25,y:647.75},0).wait(1).to({x:267.5,y:660.8},0).wait(1).to({x:252.85,y:678.2},0).wait(1).to({x:234.35,y:701.35},0).wait(1).to({x:210.65,y:732.45},0).to({_off:true},1).wait(99));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.7,0,965.5,917.3);


(lib.Snaiges = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1_copy
	this.instance = new lib.Symbol1("synched",0);
	this.instance.setTransform(910.45,191.85,1,1,0,0,0,189.3,-123.2);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(102).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:717.6,y:368.3},0).wait(1).to({x:706.15,y:404.05},0).wait(1).to({x:694.15,y:432.2},0).wait(1).to({x:681.7,y:454.55},0).wait(1).to({x:669,y:472.35},0).wait(1).to({x:656.05,y:486.4},0).wait(1).to({x:642.95,y:497.45},0).wait(1).to({x:629.75,y:506},0).wait(1).to({x:616.45,y:512.4},0).wait(1).to({x:603.1,y:517},0).wait(1).to({x:589.75,y:520.05},0).wait(1).to({x:576.4,y:521.8},0).wait(1).to({x:563.05,y:522.45},0).wait(1).to({x:549.75,y:522.2},0).wait(1).to({x:536.5,y:521.1},0).wait(1).to({x:523.3,y:519.4},0).wait(1).to({x:510.2,y:517.2},0).wait(1).to({x:497.2,y:514.55},0).wait(1).to({x:484.35,y:511.65},0).wait(1).to({x:471.6,y:508.5},0).wait(1).to({x:459.05,y:505.3},0).wait(1).to({x:446.6,y:502.05},0).wait(1).to({x:434.35,y:498.95},0).wait(1).to({x:422.3,y:496},0).wait(1).to({x:410.5,y:493.35},0).wait(1).to({x:398.9,y:491.05},0).wait(1).to({x:387.55,y:489.2},0).wait(1).to({x:376.45,y:488},0).wait(1).to({x:365.7,y:487.45},0).wait(1).to({x:355.25,y:487.7},0).wait(1).to({x:345.15,y:488.9},0).wait(1).to({x:335.45,y:491.2},0).wait(1).to({x:326.2,y:494.7},0).wait(1).to({x:317.4,y:499.65},0).wait(1).to({x:309.15,y:506.2},0).wait(1).to({x:301.5,y:514.65},0).wait(1).to({x:294.45,y:525.15},0).wait(1).to({x:288.2,y:538.15},0).wait(1).to({x:282.75,y:554},0).wait(1).to({x:278.3,y:573.2},0).wait(1).to({x:274.95,y:596.3},0).wait(1).to({x:272.95,y:624.2},0).wait(1).to({x:272.6,y:657.85},0).wait(1).to({x:274.25,y:698.85},0).wait(1).to({x:278.5,y:749.4},0).wait(1).to({x:286.35,y:812.95},0).to({_off:true},1).wait(1));

	// Layer_2_copy_copy_copy_copy
	this.instance_1 = new lib.Symbol2("synched",0);
	this.instance_1.setTransform(467.4,345.55,1,1,0,0,0,-16,45.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(78).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:484.6,y:357.15},0).wait(1).to({x:474.45,y:402.25},0).wait(1).to({x:458.45,y:440.35},0).wait(1).to({x:437.65,y:472.35},0).wait(1).to({x:412.8,y:499.05},0).wait(1).to({x:384.65,y:521.15},0).wait(1).to({x:353.75,y:539.15},0).wait(1).to({x:320.6,y:553.5},0).wait(1).to({x:285.65,y:564.65},0).wait(1).to({x:249.25,y:572.9},0).wait(1).to({x:211.85,y:578.6},0).wait(1).to({x:173.75,y:582},0).wait(1).to({x:135.25,y:583.35},0).wait(1).to({x:96.75,y:582.85},0).wait(1).to({x:58.5,y:580.75},0).wait(1).to({x:20.85,y:577.3},0).wait(1).to({x:-15.8,y:572.6},0).wait(1).to({x:-51.25,y:566.9},0).wait(1).to({x:-85.1,y:560.35},0).wait(1).to({x:-116.95,y:553.2},0).wait(1).to({x:-146.35,y:545.6},0).wait(1).to({x:-172.85,y:537.75},0).wait(1).to({x:-195.85,y:529.9},0).wait(1).to({x:-214.8,y:522.3},0).wait(1).to({x:-228.95,y:515.25},0).wait(1).to({x:-237.35,y:509.05},0).wait(1).to({x:-239,y:504.05},0).wait(1).to({x:-232.45,y:500.85},0).wait(1).to({x:-187.65,y:496.95},0).wait(1).to({x:-157.65,y:498.05},0).wait(1).to({x:-131.95,y:500.6},0).wait(1).to({x:-108.75,y:504.1},0).wait(1).to({x:-87.3,y:508.3},0).wait(1).to({x:-67.2,y:513},0).wait(1).to({x:-48.25,y:518.15},0).wait(1).to({x:-30.4,y:523.75},0).wait(1).to({x:-13.45,y:529.8},0).wait(1).to({x:2.6,y:536.25},0).wait(1).to({x:17.65,y:543.1},0).wait(1).to({x:31.9,y:550.4},0).wait(1).to({x:45.15,y:558.15},0).wait(1).to({x:57.45,y:566.4},0).wait(1).to({x:68.65,y:575.2},0).wait(1).to({x:78.7,y:584.6},0).wait(1).to({x:87.4,y:594.7},0).wait(1).to({x:94.5,y:605.65},0).wait(1).to({x:99.7,y:617.6},0).wait(1).to({x:102.45,y:630.9},0).wait(1).to({x:101.9,y:646},0).wait(1).to({x:96.35,y:663.8},0).wait(1).to({x:81.6,y:686.7},0).wait(1).to({x:33.65,y:728.1},0).to({_off:true},1).wait(19));

	// Layer_4_copy_copy_copy
	this.instance_2 = new lib.Symbol3("synched",0);
	this.instance_2.setTransform(156.85,319.25,1,1,0,0,0,-10.1,33.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(69).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:142.7,y:337.8},0).wait(1).to({x:118.8,y:379.85},0).wait(1).to({x:97.5,y:415.6},0).wait(1).to({x:78.5,y:445.9},0).wait(1).to({x:61.55,y:471.5},0).wait(1).to({x:46.45,y:492.95},0).wait(1).to({x:32.95,y:510.65},0).wait(1).to({x:21.05,y:525.05},0).wait(1).to({x:10.5,y:536.45},0).wait(1).to({x:1.3,y:545.2},0).wait(1).to({x:-6.7,y:551.5},0).wait(1).to({x:-13.55,y:555.6},0).wait(1).to({x:-19.35,y:557.7},0).wait(1).to({x:-24.1,y:558.05},0).wait(1).to({x:-27.85,y:556.7},0).wait(1).to({x:-30.65,y:553.9},0).wait(1).to({x:-32.55,y:549.8},0).wait(1).to({x:-33.55,y:544.55},0).wait(1).to({x:-33.7,y:538.25},0).wait(1).to({x:-33,y:531.05},0).wait(1).to({x:-31.4,y:523.1},0).wait(1).to({x:-29,y:514.55},0).wait(1).to({x:-25.75,y:505.55},0).wait(1).to({x:-21.65,y:496.3},0).wait(1).to({x:-16.65,y:486.95},0).wait(1).to({x:-10.7,y:477.7},0).wait(1).to({x:-3.85,y:468.8},0).wait(1).to({x:4,y:460.65},0).wait(1).to({x:26.15,y:447.15},0).wait(1).to({x:41.55,y:442.45},0).wait(1).to({x:55,y:440.3},0).wait(1).to({x:67.35,y:439.65},0).wait(1).to({x:78.9,y:440.05},0).wait(1).to({x:89.75,y:441.3},0).wait(1).to({x:100.1,y:443.3},0).wait(1).to({x:109.95,y:445.9},0).wait(1).to({x:119.3,y:449.15},0).wait(1).to({x:128.25,y:452.95},0).wait(1).to({x:136.75,y:457.35},0).wait(1).to({x:144.85,y:462.3},0).wait(1).to({x:152.5,y:467.85},0).wait(1).to({x:159.7,y:473.95},0).wait(1).to({x:166.4,y:480.75},0).wait(1).to({x:172.6,y:488.15},0).wait(1).to({x:178.3,y:496.35},0).wait(1).to({x:183.35,y:505.3},0).wait(1).to({x:187.7,y:515.15},0).wait(1).to({x:191.35,y:526},0).wait(1).to({x:194.05,y:538.1},0).wait(1).to({x:195.75,y:551.55},0).wait(1).to({x:196.05,y:566.8},0).wait(1).to({x:194.7,y:584.3},0).wait(1).to({x:191,y:604.95},0).wait(1).to({x:183.65,y:630.35},0).wait(1).to({x:169.7,y:664.7},0).wait(1).to({x:130.3,y:732.85},0).to({_off:true},1).wait(24));

	// Layer_3_copy_copy_copy
	this.instance_3 = new lib.Symbol4("synched",0);
	this.instance_3.setTransform(231.55,122.6,1,1,0,0,0,0.3,34.2);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(67).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:333.6,y:171.1},0).wait(1).to({x:301.8,y:182.25},0).wait(1).to({x:278.25,y:193.7},0).wait(1).to({x:261,y:205.4},0).wait(1).to({x:248.65,y:217.3},0).wait(1).to({x:240.3,y:229.4},0).wait(1).to({x:235.3,y:241.6},0).wait(1).to({x:233.05,y:253.9},0).wait(1).to({x:233.1,y:266.35},0).wait(1).to({x:235.15,y:278.85},0).wait(1).to({x:238.9,y:291.45},0).wait(1).to({x:244.05,y:304.1},0).wait(1).to({x:250.45,y:316.85},0).wait(1).to({x:257.95,y:329.65},0).wait(1).to({x:266.3,y:342.55},0).wait(1).to({x:275.35,y:355.45},0).wait(1).to({x:285.05,y:368.4},0).wait(1).to({x:295.25,y:381.45},0).wait(1).to({x:305.8,y:394.5},0).wait(1).to({x:316.65,y:407.6},0).wait(1).to({x:327.6,y:420.7},0).wait(1).to({x:338.7,y:433.9},0).wait(1).to({x:349.7,y:447.1},0).wait(1).to({x:360.6,y:460.35},0).wait(1).to({x:371.25,y:473.65},0).wait(1).to({x:381.6,y:486.95},0).wait(1).to({x:391.5,y:500.25},0).wait(1).to({x:400.85,y:513.65},0).wait(1).to({x:409.55,y:527.05},0).wait(1).to({x:417.5,y:540.45},0).wait(1).to({x:424.5,y:553.9},0).wait(1).to({x:430.5,y:567.35},0).wait(1).to({x:435.25,y:580.85},0).wait(1).to({x:438.65,y:594.4},0).wait(1).to({x:440.45,y:607.95},0).wait(1).to({x:440.4,y:621.5},0).wait(1).to({x:438.2,y:635.1},0).wait(1).to({x:433.6,y:648.75},0).wait(1).to({x:426.2,y:662.4},0).wait(1).to({x:415.4,y:676.1},0).wait(1).to({x:400.7,y:689.8},0).wait(1).to({x:381.2,y:703.5},0).wait(1).to({x:355.9,y:717.3},0).wait(1).to({x:323.25,y:731.1},0).wait(1).to({x:281.05,y:744.95},0).wait(1).to({x:225.75,y:758.85},0).to({_off:true},1).wait(36));

	// Layer_2_copy_copy_copy
	this.instance_4 = new lib.Symbol2("synched",0);
	this.instance_4.setTransform(113.5,313.95,1,1,0,0,0,0.4,49.4);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:72.95,y:278.45},0).wait(1).to({x:37.65,y:288.35},0).wait(1).to({x:9.05,y:298},0).wait(1).to({x:-14.4,y:307.45},0).wait(1).to({x:-33.85,y:316.75},0).wait(1).to({x:-50,y:326},0).wait(1).to({x:-63.45,y:335.1},0).wait(1).to({x:-74.55,y:344.2},0).wait(1).to({x:-83.7,y:353.2},0).wait(1).to({x:-91.2,y:362.2},0).wait(1).to({x:-97.25,y:371.2},0).wait(1).to({x:-102.05,y:380.15},0).wait(1).to({x:-105.75,y:389.1},0).wait(1).to({x:-108.5,y:398.05},0).wait(1).to({x:-110.5,y:407},0).wait(1).to({x:-111.75,y:415.95},0).wait(1).to({x:-112.4,y:424.95},0).wait(1).to({x:-112.55,y:433.95},0).wait(1).to({x:-112.3,y:443},0).wait(1).to({x:-111.75,y:452.1},0).wait(1).to({x:-110.9,y:461.2},0).wait(1).to({x:-109.85,y:470.35},0).wait(1).to({x:-108.75,y:479.6},0).wait(1).to({x:-107.55,y:488.85},0).wait(1).to({x:-106.4,y:498.2},0).wait(1).to({x:-105.35,y:507.65},0).wait(1).to({x:-104.5,y:517.15},0).wait(1).to({x:-103.9,y:526.7},0).wait(1).to({x:-103.6,y:536.4},0).wait(1).to({x:-103.75,y:546.15},0).wait(1).to({x:-104.35,y:556.05},0).wait(1).to({x:-105.6,y:566.1},0).wait(1).to({x:-107.55,y:576.25},0).wait(1).to({x:-110.35,y:586.55},0).wait(1).to({x:-114.1,y:597.05},0).wait(1).to({x:-119,y:607.7},0).wait(1).to({x:-125.2,y:618.6},0).wait(1).to({x:-132.95,y:629.7},0).wait(1).to({x:-142.5,y:641.1},0).wait(1).to({x:-154.15,y:652.8},0).wait(1).to({x:-168.4,y:664.9},0).wait(1).to({x:-185.65,y:677.45},0).wait(1).to({x:-206.75,y:690.5},0).wait(1).to({x:-232.6,y:704.25},0).wait(1).to({x:-264.7,y:718.8},0).wait(1).to({x:-305.4,y:734.6},0).to({_off:true},1).wait(3));

	// Layer_1_copy_copy_copy
	this.instance_5 = new lib.Symbol1("synched",0);
	this.instance_5.setTransform(356.85,196.05,1,1,0,0,0,189.3,-123.1);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(98).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:164.05,y:361.65},0).wait(1).to({x:153.3,y:388.9},0).wait(1).to({x:142.4,y:409.65},0).wait(1).to({x:131.45,y:425.2},0).wait(1).to({x:120.45,y:436.5},0).wait(1).to({x:109.5,y:444.25},0).wait(1).to({x:98.55,y:449},0).wait(1).to({x:87.65,y:451.25},0).wait(1).to({x:76.8,y:451.35},0).wait(1).to({x:66.05,y:449.65},0).wait(1).to({x:55.4,y:446.45},0).wait(1).to({x:44.85,y:441.95},0).wait(1).to({x:34.45,y:436.45},0).wait(1).to({x:24.2,y:430.05},0).wait(1).to({x:14.1,y:423},0).wait(1).to({x:4.2,y:415.45},0).wait(1).to({x:-5.55,y:407.5},0).wait(1).to({x:-15.15,y:399.4},0).wait(1).to({x:-24.5,y:391.2},0).wait(1).to({x:-33.6,y:383.15},0).wait(1).to({x:-42.45,y:375.3},0).wait(1).to({x:-51.05,y:367.85},0).wait(1).to({x:-59.4,y:360.9},0).wait(1).to({x:-67.4,y:354.65},0).wait(1).to({x:-75.05,y:349.2},0).wait(1).to({x:-82.35,y:344.75},0).wait(1).to({x:-89.3,y:341.55},0).wait(1).to({x:-95.75,y:339.7},0).wait(1).to({x:-101.8,y:339.45},0).wait(1).to({x:-107.3,y:341.1},0).wait(1).to({x:-112.25,y:344.9},0).wait(1).to({x:-116.55,y:351.15},0).wait(1).to({x:-120.15,y:360.25},0).wait(1).to({x:-123,y:372.65},0).wait(1).to({x:-124.9,y:388.9},0).wait(1).to({x:-125.8,y:409.65},0).wait(1).to({x:-125.5,y:435.8},0).wait(1).to({x:-123.75,y:468.45},0).wait(1).to({x:-120.3,y:509.05},0).wait(1).to({x:-114.7,y:559.7},0).wait(1).to({x:-106.35,y:623.5},0).to({_off:true},1).wait(10));

	// Layer_4_copy_copy
	this.instance_6 = new lib.Symbol3("synched",0);
	this.instance_6.setTransform(171.6,257.8,1,1,0,0,0,-10.1,33.5);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(93).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:175.8,y:242.85},0).wait(1).to({x:167,y:258.75},0).wait(1).to({x:158.1,y:274.55},0).wait(1).to({x:149,y:290.2},0).wait(1).to({x:139.75,y:305.8},0).wait(1).to({x:130.35,y:321.2},0).wait(1).to({x:120.65,y:336.6},0).wait(1).to({x:110.8,y:351.8},0).wait(1).to({x:100.7,y:366.8},0).wait(1).to({x:90.35,y:381.7},0).wait(1).to({x:79.75,y:396.4},0).wait(1).to({x:68.8,y:410.85},0).wait(1).to({x:57.55,y:425.05},0).wait(1).to({x:45.9,y:438.95},0).wait(1).to({x:33.9,y:452.45},0).wait(1).to({x:21.35,y:465.6},0).wait(1).to({x:8.3,y:478.15},0).wait(1).to({x:-5.3,y:490.05},0).wait(1).to({x:-19.7,y:501.05},0).wait(1).to({x:-34.95,y:510.85},0).wait(1).to({x:-51.2,y:518.8},0).wait(1).to({x:-68.55,y:524},0).wait(1).to({x:-86.55,y:524.35},0).wait(1).to({x:-102.85,y:516.95},0).wait(1).to({x:-112.15,y:501.7},0).wait(1).to({x:-112.55,y:483.75},0).wait(1).to({x:-106,y:466.95},0).wait(1).to({x:-94.55,y:453},0).wait(1).to({x:-80.2,y:443.1},0).wait(1).to({x:-64.1,y:436.85},0).wait(1).to({x:-46.7,y:436.5},0).wait(1).to({x:-31.2,y:444.1},0).wait(1).to({x:-19.4,y:456.6},0).wait(1).to({x:-11.95,y:472.4},0).wait(1).to({x:-6.2,y:488.8},0).wait(1).to({x:2.8,y:503.7},0).wait(1).to({x:12.95,y:517.85},0).wait(1).to({x:23.85,y:531.45},0).wait(1).to({x:35.4,y:544.5},0).wait(1).to({x:47.5,y:557.05},0).wait(1).to({x:60.2,y:569},0).wait(1).to({x:73.45,y:580.25},0).wait(1).to({x:86.8,y:591.5},0).wait(1).to({x:95.85,y:606.3},0).wait(1).to({x:98.9,y:623.35},0).wait(1).to({x:97.15,y:640.65},0).wait(1).to({x:92.2,y:657.35},0).wait(1).to({x:85.05,y:673.25},0).wait(1).to({x:76.35,y:688.35},0).wait(1).to({x:66.3,y:702.6},0).wait(1).to({x:55.15,y:715.95},0).wait(1).to({x:42.9,y:728.35},0).wait(1).to({x:29.35,y:739.35},0).wait(1).to({x:14.25,y:747.95},0).to({_off:true},1).wait(2));

	// Layer_3_copy_copy
	this.instance_7 = new lib.Symbol4("synched",0);
	this.instance_7.setTransform(215.55,185.6,1,1,0,0,0,0.3,34.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(99).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:315.65,y:233.4},0).wait(1).to({x:279.3,y:242.65},0).wait(1).to({x:249.45,y:251.3},0).wait(1).to({x:224.75,y:259.55},0).wait(1).to({x:204.2,y:267.4},0).wait(1).to({x:187.1,y:275},0).wait(1).to({x:172.8,y:282.3},0).wait(1).to({x:160.85,y:289.45},0).wait(1).to({x:150.95,y:296.45},0).wait(1).to({x:142.75,y:303.3},0).wait(1).to({x:136,y:310},0).wait(1).to({x:130.45,y:316.65},0).wait(1).to({x:125.9,y:323.2},0).wait(1).to({x:122.25,y:329.75},0).wait(1).to({x:119.25,y:336.2},0).wait(1).to({x:116.8,y:342.65},0).wait(1).to({x:114.8,y:349.05},0).wait(1).to({x:113.1,y:355.5},0).wait(1).to({x:111.55,y:361.9},0).wait(1).to({x:110.05,y:368.35},0).wait(1).to({x:108.55,y:374.85},0).wait(1).to({x:106.8,y:381.35},0).wait(1).to({x:104.85,y:387.95},0).wait(1).to({x:102.45,y:394.55},0).wait(1).to({x:99.6,y:401.3},0).wait(1).to({x:96.05,y:408.1},0).wait(1).to({x:91.75,y:415},0).wait(1).to({x:86.55,y:422.05},0).wait(1).to({x:80.25,y:429.25},0).wait(1).to({x:72.75,y:436.6},0).wait(1).to({x:63.75,y:444.1},0).wait(1).to({x:53.1,y:451.85},0).wait(1).to({x:40.55,y:459.8},0).wait(1).to({x:25.8,y:468.05},0).wait(1).to({x:8.45,y:476.55},0).wait(1).to({x:-11.9,y:485.45},0).wait(1).to({x:-35.75,y:494.75},0).wait(1).to({x:-63.75,y:504.55},0).wait(1).to({x:-96.85,y:514.95},0).wait(1).to({x:-136.15,y:526.05},0).wait(1).to({x:-183.3,y:538.05},0).wait(1).to({x:-240.7,y:551.3},0).to({_off:true},1).wait(8));

	// Layer_2_copy_copy
	this.instance_8 = new lib.Symbol2("synched",0);
	this.instance_8.setTransform(-1.1,243.8,1,1,0,0,0,0.4,49.4);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(103).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:-40.4,y:208.4},0).wait(1).to({x:-72.2,y:218.55},0).wait(1).to({x:-95.2,y:228.55},0).wait(1).to({x:-111.35,y:238.45},0).wait(1).to({x:-121.85,y:248.3},0).wait(1).to({x:-127.75,y:258.05},0).wait(1).to({x:-129.75,y:267.8},0).wait(1).to({x:-128.45,y:277.5},0).wait(1).to({x:-124.35,y:287.2},0).wait(1).to({x:-117.9,y:296.85},0).wait(1).to({x:-109.3,y:306.55},0).wait(1).to({x:-98.95,y:316.25},0).wait(1).to({x:-87.1,y:326},0).wait(1).to({x:-73.9,y:335.75},0).wait(1).to({x:-59.6,y:345.55},0).wait(1).to({x:-44.35,y:355.35},0).wait(1).to({x:-28.4,y:365.2},0).wait(1).to({x:-11.8,y:375.1},0).wait(1).to({x:5.2,y:385.1},0).wait(1).to({x:22.6,y:395.1},0).wait(1).to({x:40.15,y:405.2},0).wait(1).to({x:57.75,y:415.4},0).wait(1).to({x:75.3,y:425.65},0).wait(1).to({x:92.6,y:436},0).wait(1).to({x:109.55,y:446.4},0).wait(1).to({x:126,y:456.95},0).wait(1).to({x:141.8,y:467.6},0).wait(1).to({x:156.8,y:478.4},0).wait(1).to({x:170.75,y:489.35},0).wait(1).to({x:183.55,y:500.4},0).wait(1).to({x:194.95,y:511.65},0).wait(1).to({x:204.7,y:523.1},0).wait(1).to({x:212.5,y:534.7},0).wait(1).to({x:218.1,y:546.6},0).wait(1).to({x:221,y:558.75},0).wait(1).to({x:220.85,y:571.15},0).wait(1).to({x:217,y:583.95},0).wait(1).to({x:208.75,y:597.15},0).wait(1).to({x:195.2,y:610.8},0).wait(1).to({x:175.05,y:625.05},0).wait(1).to({x:146.55,y:640.05},0).wait(1).to({x:107.1,y:656},0).to({_off:true},1).wait(4));

	// Layer_1_copy_copy
	this.instance_9 = new lib.Symbol1("synched",0);
	this.instance_9.setTransform(204.1,287.6,1,1,0,0,0,7,7.9);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(92).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:195,y:334.2},0).wait(1).to({x:187.3,y:372.7},0).wait(1).to({x:180.75,y:404.4},0).wait(1).to({x:175,y:430.7},0).wait(1).to({x:169.9,y:452.65},0).wait(1).to({x:165.35,y:471},0).wait(1).to({x:161.15,y:486.3},0).wait(1).to({x:157.25,y:499},0).wait(1).to({x:153.65,y:509.5},0).wait(1).to({x:150.15,y:518.15},0).wait(1).to({x:146.85,y:525.15},0).wait(1).to({x:143.55,y:530.7},0).wait(1).to({x:140.35,y:535.1},0).wait(1).to({x:137.1,y:538.45},0).wait(1).to({x:133.8,y:540.85},0).wait(1).to({x:130.45,y:542.55},0).wait(1).to({x:127,y:543.65},0).wait(1).to({x:123.4,y:544.2},0).wait(1).to({x:119.65,y:544.4},0).wait(1).to({x:115.7,y:544.3},0).wait(1).to({x:111.5,y:544},0).wait(1).to({x:107.05,y:543.65},0).wait(1).to({x:102.25,y:543.35},0).wait(1).to({x:97.15,y:543.15},0).wait(1).to({x:91.7},0).wait(1).to({x:85.8,y:543.55},0).wait(1).to({x:79.45,y:544.35},0).wait(1).to({x:72.6,y:545.75},0).wait(1).to({x:65.15,y:547.9},0).wait(1).to({x:57.1,y:550.85},0).wait(1).to({x:48.3,y:554.85},0).wait(1).to({x:38.75,y:560.05},0).wait(1).to({x:28.3,y:566.7},0).wait(1).to({x:16.85,y:574.95},0).wait(1).to({x:4.35,y:585.15},0).wait(1).to({x:-9.55,y:597.65},0).wait(1).to({x:-24.9,y:612.85},0).wait(1).to({x:-42.05,y:631.3},0).wait(1).to({x:-61.3,y:653.75},0).wait(1).to({x:-83.1,y:681.05},0).wait(1).to({x:-108.1,y:714.55},0).wait(1).to({x:-137.25,y:756.25},0).to({_off:true},1).wait(15));

	// Layer_2_copy_copy_copy
	this.instance_10 = new lib.Symbol2("synched",0);
	this.instance_10.setTransform(64.1,235.3,1,1,0,0,0,-16,45.5);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(94).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:84,y:246.7},0).wait(1).to({x:81.3,y:291.2},0).wait(1).to({x:76.7,y:328.4},0).wait(1).to({x:70.55,y:359.25},0).wait(1).to({x:63.15,y:384.55},0).wait(1).to({x:54.75,y:405.1},0).wait(1).to({x:45.5,y:421.4},0).wait(1).to({x:35.6,y:433.95},0).wait(1).to({x:25.2,y:443.15},0).wait(1).to({x:14.45,y:449.4},0).wait(1).to({x:3.6,y:453},0).wait(1).to({x:-7.45,y:454.25},0).wait(1).to({x:-18.45,y:453.45},0).wait(1).to({x:-29.25,y:450.75},0).wait(1).to({x:-39.85,y:446.5},0).wait(1).to({x:-50,y:440.85},0).wait(1).to({x:-59.65,y:434.05},0).wait(1).to({x:-68.65,y:426.25},0).wait(1).to({x:-76.85,y:417.7},0).wait(1).to({x:-84.1,y:408.6},0).wait(1).to({x:-90.25,y:399.15},0).wait(1).to({x:-95.1,y:389.6},0).wait(1).to({x:-98.4,y:380.2},0).wait(1).to({x:-99.95,y:371.25},0).wait(1).to({x:-99.45,y:363.05},0).wait(1).to({x:-96.45,y:355.95},0).wait(1).to({x:-90.65,y:350.4},0).wait(1).to({x:-81.4,y:346.95},0).wait(1).to({x:-52.9,y:344.5},0).wait(1).to({x:-45.3,y:347.8},0).wait(1).to({x:-43.3,y:353},0).wait(1).to({x:-44.25,y:359.35},0).wait(1).to({x:-47.05,y:366.65},0).wait(1).to({x:-51.15,y:374.75},0).wait(1).to({x:-56.15,y:383.55},0).wait(1).to({x:-61.95,y:393},0).wait(1).to({x:-68.25,y:403.2},0).wait(1).to({x:-75,y:414.05},0).wait(1).to({x:-82.05,y:425.6},0).wait(1).to({x:-89.4,y:437.95},0).wait(1).to({x:-96.85,y:451.1},0).wait(1).to({x:-104.45,y:465.15},0).wait(1).to({x:-112.05,y:480.15},0).wait(1).to({x:-119.6,y:496.35},0).wait(1).to({x:-127,y:513.85},0).wait(1).to({x:-134.15,y:532.9},0).wait(1).to({x:-140.85,y:553.95},0).wait(1).to({x:-147,y:577.5},0).wait(1).to({x:-152.15,y:604.5},0).wait(1).to({x:-155.7,y:636.85},0).wait(1).to({x:-156.1,y:679.05},0).wait(1).to({x:-144.15,y:757.3},0).to({_off:true},1).wait(3));

	// Layer_4_copy_copy
	this.instance_11 = new lib.Symbol3("synched",0);
	this.instance_11.setTransform(383.35,208.95,1,1,0,0,0,-10.1,33.5);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(82).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:368.1,y:228.05},0).wait(1).to({x:341.15,y:271.55},0).wait(1).to({x:315.2,y:309.6},0).wait(1).to({x:290.2,y:342.85},0).wait(1).to({x:266.15,y:371.9},0).wait(1).to({x:242.95,y:397.25},0).wait(1).to({x:220.65,y:419.25},0).wait(1).to({x:199.2,y:438.3},0).wait(1).to({x:178.6,y:454.6},0).wait(1).to({x:158.9,y:468.45},0).wait(1).to({x:140.1,y:480},0).wait(1).to({x:122.15,y:489.5},0).wait(1).to({x:105.15,y:497.05},0).wait(1).to({x:89.1,y:502.9},0).wait(1).to({x:74,y:507.1},0).wait(1).to({x:60,y:509.75},0).wait(1).to({x:47,y:511.05},0).wait(1).to({x:35.2,y:511},0).wait(1).to({x:24.6,y:509.8},0).wait(1).to({x:15.25,y:507.5},0).wait(1).to({x:7.3,y:504.2},0).wait(1).to({x:0.95,y:499.95},0).wait(1).to({x:-3.85,y:494.9},0).wait(1).to({x:-6.85,y:489.1},0).wait(1).to({x:-7.85,y:482.65},0).wait(1).to({x:-6.55,y:475.65},0).wait(1).to({x:-2.75,y:468.3},0).wait(1).to({x:4,y:460.65},0).wait(1).to({x:20.5,y:447.7},0).wait(1).to({x:28.2,y:443.8},0).wait(1).to({x:33.45,y:442.45},0).wait(1).to({x:37.3,y:442.65},0).wait(1).to({x:40.2,y:443.9},0).wait(1).to({x:42.3,y:446.05},0).wait(1).to({x:43.8,y:448.9},0).wait(1).to({x:44.7,y:452.45},0).wait(1).to({x:45.1,y:456.55},0).wait(1).to({x:45.05,y:461.3},0).wait(1).to({x:44.5,y:466.55},0).wait(1).to({x:43.55,y:472.4},0).wait(1).to({x:42.1,y:478.85},0).wait(1).to({x:40.25,y:485.9},0).wait(1).to({x:37.9,y:493.55},0).wait(1).to({x:35.05,y:501.9},0).wait(1).to({x:31.65,y:510.95},0).wait(1).to({x:27.65,y:520.85},0).wait(1).to({x:23.05,y:531.6},0).wait(1).to({x:17.7,y:543.35},0).wait(1).to({x:11.5,y:556.3},0).wait(1).to({x:4.3,y:570.7},0).wait(1).to({x:-4.1,y:586.8},0).wait(1).to({x:-14.1,y:605.15},0).wait(1).to({x:-26.3,y:626.65},0).wait(1).to({x:-41.85,y:652.9},0).wait(1).to({x:-63.55,y:687.95},0).wait(1).to({x:-108.6,y:756.7},0).to({_off:true},1).wait(11));

	// Layer_1_copy_copy_copy
	this.instance_12 = new lib.Symbol1("synched",0);
	this.instance_12.setTransform(272.3,242.05,1,1,0,0,0,-26.7,88.5);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(94).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:268.9,y:175.2},0).wait(1).to({x:236.05,y:191.35},0).wait(1).to({x:206.8,y:208.75},0).wait(1).to({x:180.7,y:227.1},0).wait(1).to({x:157.3,y:246.1},0).wait(1).to({x:136.3,y:265.65},0).wait(1).to({x:117.35,y:285.45},0).wait(1).to({x:100.2,y:305.35},0).wait(1).to({x:84.75,y:325.25},0).wait(1).to({x:70.65,y:345},0).wait(1).to({x:57.9,y:364.4},0).wait(1).to({x:46.25,y:383.4},0).wait(1).to({x:35.55,y:401.85},0).wait(1).to({x:25.75,y:419.6},0).wait(1).to({x:16.7,y:436.55},0).wait(1).to({x:8.3,y:452.5},0).wait(1).to({x:0.45,y:467.35},0).wait(1).to({x:-7.05,y:480.95},0).wait(1).to({x:-14.2,y:493.05},0).wait(1).to({x:-21.2,y:503.55},0).wait(1).to({x:-28.1,y:512.2},0).wait(1).to({x:-35,y:518.7},0).wait(1).to({x:-42.15,y:522.85},0).wait(1).to({x:-49.55,y:524.25},0).wait(1).to({x:-57.5,y:522.5},0).wait(1).to({x:-66.15,y:517.2},0).wait(1).to({x:-75.7,y:507.65},0).wait(1).to({x:-86.55,y:493.15},0).wait(1).to({x:-93.95,y:472.55},0).wait(1).to({x:-91.4,y:464.1},0).wait(1).to({x:-86.4,y:459.1},0).wait(1).to({x:-80.2,y:456.15},0).wait(1).to({x:-73.3,y:454.6},0).wait(1).to({x:-66,y:454.2},0).wait(1).to({x:-58.45,y:454.75},0).wait(1).to({x:-50.75,y:456.2},0).wait(1).to({x:-43,y:458.4},0).wait(1).to({x:-35.35,y:461.35},0).wait(1).to({x:-27.75,y:465.05},0).wait(1).to({x:-20.3,y:469.5},0).wait(1).to({x:-13.05,y:474.7},0).wait(1).to({x:-6.15,y:480.7},0).wait(1).to({x:0.45,y:487.55},0).wait(1).to({x:6.65,y:495.3},0).wait(1).to({x:12.25,y:504.05},0).wait(1).to({x:17.25,y:513.95},0).wait(1).to({x:21.5,y:525.15},0).wait(1).to({x:24.75,y:537.85},0).wait(1).to({x:26.8,y:552.5},0).wait(1).to({x:27.15,y:569.55},0).wait(1).to({x:25.1,y:589.95},0).wait(1).to({x:19.4,y:615.4},0).wait(1).to({x:6.8,y:650.2},0).wait(1).to({x:-32.45,y:719.9},0).to({_off:true},1).wait(1));

	// Layer_4_copy_copy
	this.instance_13 = new lib.Symbol3("synched",0);
	this.instance_13.setTransform(150.15,215.1,1,1,0,0,0,-10.1,33.5);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(75).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:135.55,y:234.1},0).wait(1).to({x:110.4,y:277.45},0).wait(1).to({x:87.25,y:315.2},0).wait(1).to({x:65.8,y:348.1},0).wait(1).to({x:45.95,y:376.7},0).wait(1).to({x:27.6,y:401.55},0).wait(1).to({x:10.55,y:423.05},0).wait(1).to({x:-5.2,y:441.5},0).wait(1).to({x:-19.8,y:457.2},0).wait(1).to({x:-33.3,y:470.4},0).wait(1).to({x:-45.7,y:481.3},0).wait(1).to({x:-57.05,y:490.1},0).wait(1).to({x:-67.4,y:497},0).wait(1).to({x:-76.7,y:502.15},0).wait(1).to({x:-85.05,y:505.65},0).wait(1).to({x:-92.45,y:507.65},0).wait(1).to({x:-98.8,y:508.25},0).wait(1).to({x:-104.2,y:507.55},0).wait(1).to({x:-108.6,y:505.7},0).wait(1).to({x:-111.95,y:502.8},0).wait(1).to({x:-114.25,y:498.9},0).wait(1).to({x:-115.4,y:494.15},0).wait(1).to({y:488.6},0).wait(1).to({x:-114.2,y:482.35},0).wait(1).to({x:-111.6,y:475.55},0).wait(1).to({x:-107.6,y:468.25},0).wait(1).to({x:-101.95,y:460.7},0).wait(1).to({x:-94.55,y:453},0).wait(1).to({x:-68.4,y:439.85},0).wait(1).to({x:-47.8,y:436.1},0).wait(1).to({x:-28.95,y:435.15},0).wait(1).to({x:-11.1,y:435.8},0).wait(1).to({x:5.95,y:437.65},0).wait(1).to({x:22.45,y:440.4},0).wait(1).to({x:38.35,y:444},0).wait(1).to({x:53.75,y:448.35},0).wait(1).to({x:68.7,y:453.4},0).wait(1).to({x:83.1,y:459.1},0).wait(1).to({x:97.05,y:465.45},0).wait(1).to({x:110.5,y:472.5},0).wait(1).to({x:123.45,y:480.25},0).wait(1).to({x:135.8,y:488.75},0).wait(1).to({x:147.55,y:498.05},0).wait(1).to({x:158.65,y:508.2},0).wait(1).to({x:169.05,y:519.3},0).wait(1).to({x:178.55,y:531.5},0).wait(1).to({x:187.1,y:544.9},0).wait(1).to({x:194.45,y:559.85},0).wait(1).to({x:200.4,y:576.6},0).wait(1).to({x:204.45,y:595.75},0).wait(1).to({x:205.9,y:618.2},0).wait(1).to({x:203.4,y:645.55},0).wait(1).to({x:193.55,y:682.15},0).wait(1).to({x:156.35,y:753.1},0).to({_off:true},1).wait(20));

	// Layer_3_copy_copy
	this.instance_14 = new lib.Symbol4("synched",0);
	this.instance_14.setTransform(134.6,99.2,1,1,0,0,0,0.3,34.2);
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(95).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:235.05,y:147.5},0).wait(1).to({x:199.5,y:158.05},0).wait(1).to({x:170.9,y:168.65},0).wait(1).to({x:147.75,y:179.3},0).wait(1).to({x:129.05,y:190},0).wait(1).to({x:113.9,y:200.7},0).wait(1).to({x:101.75,y:211.5},0).wait(1).to({x:92.15,y:222.3},0).wait(1).to({x:84.7,y:233.1},0).wait(1).to({x:79.05,y:244},0).wait(1).to({x:74.9,y:254.9},0).wait(1).to({x:72.1,y:265.85},0).wait(1).to({x:70.35,y:276.8},0).wait(1).to({x:69.5,y:287.8},0).wait(1).to({x:69.45,y:298.85},0).wait(1).to({x:69.95,y:309.9},0).wait(1).to({x:70.9,y:321},0).wait(1).to({x:72.2,y:332.15},0).wait(1).to({x:73.65,y:343.35},0).wait(1).to({x:75.2,y:354.55},0).wait(1).to({x:76.7,y:365.85},0).wait(1).to({x:78.05,y:377.15},0).wait(1).to({x:79.1,y:388.5},0).wait(1).to({x:79.75,y:399.9},0).wait(1).to({x:79.9,y:411.35},0).wait(1).to({x:79.35,y:422.85},0).wait(1).to({x:77.95,y:434.4},0).wait(1).to({x:75.65,y:446},0).wait(1).to({x:72.2,y:457.65},0).wait(1).to({x:67.5,y:469.4},0).wait(1).to({x:61.25,y:481.25},0).wait(1).to({x:53.25,y:493.15},0).wait(1).to({x:43.25,y:505.1},0).wait(1).to({x:30.9,y:517.2},0).wait(1).to({x:15.9,y:529.4},0).wait(1).to({x:-2.25,y:541.7},0).wait(1).to({x:-24.1,y:554.15},0).wait(1).to({x:-50.35,y:566.8},0).wait(1).to({x:-81.9,y:579.6},0).wait(1).to({x:-119.95,y:592.65},0).wait(1).to({x:-166.25,y:606},0).wait(1).to({x:-223.35,y:619.7},0).to({_off:true},1).wait(12));

	// Layer_2_copy_copy
	this.instance_15 = new lib.Symbol2("synched",0);
	this.instance_15.setTransform(-186,253.3,1,1,0,0,0,0.4,49.4);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(104).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:-224.85,y:218},0).wait(1).to({x:-255.45,y:228.3},0).wait(1).to({x:-276.7,y:238.5},0).wait(1).to({x:-290.6,y:248.7},0).wait(1).to({x:-298.5,y:258.9},0).wait(1).to({x:-301.5,y:269.05},0).wait(1).to({x:-300.35,y:279.2},0).wait(1).to({x:-295.7,y:289.35},0).wait(1).to({x:-288.1,y:299.5},0).wait(1).to({x:-277.9,y:309.7},0).wait(1).to({x:-265.5,y:319.9},0).wait(1).to({x:-251.2,y:330.15},0).wait(1).to({x:-235.25,y:340.4},0).wait(1).to({x:-217.95,y:350.7},0).wait(1).to({x:-199.45,y:361.05},0).wait(1).to({x:-180,y:371.45},0).wait(1).to({x:-159.7,y:381.85},0).wait(1).to({x:-138.75,y:392.35},0).wait(1).to({x:-117.35,y:402.9},0).wait(1).to({x:-95.55,y:413.55},0).wait(1).to({x:-73.6,y:424.2},0).wait(1).to({x:-51.6,y:434.95},0).wait(1).to({x:-29.7,y:445.8},0).wait(1).to({x:-8,y:456.75},0).wait(1).to({x:13.2,y:467.75},0).wait(1).to({x:33.95,y:478.85},0).wait(1).to({x:54,y:490.1},0).wait(1).to({x:73.2,y:501.45},0).wait(1).to({x:91.3,y:512.9},0).wait(1).to({x:108.15,y:524.55},0).wait(1).to({x:123.5,y:536.3},0).wait(1).to({x:137.05,y:548.25},0).wait(1).to({x:148.55,y:560.4},0).wait(1).to({x:157.7,y:572.75},0).wait(1).to({x:163.95,y:585.3},0).wait(1).to({x:166.95,y:598.2},0).wait(1).to({x:166,y:611.35},0).wait(1).to({x:160.35,y:624.9},0).wait(1).to({x:149,y:638.85},0).wait(1).to({x:130.65,y:653.35},0).wait(1).to({x:103.35,y:668.5},0).wait(1).to({x:64.35,y:684.5},0).to({_off:true},1).wait(3));

	// Layer_1_copy_copy
	this.instance_16 = new lib.Symbol1("synched",0);
	this.instance_16.setTransform(236.95,191.95,1,1,0,0,0,7,7.9);
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(73).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:235.15,y:206.35},0).wait(1).to({x:233.6,y:221.65},0).wait(1).to({x:232.15,y:236.95},0).wait(1).to({x:230.75,y:252.25},0).wait(1).to({x:229.35,y:267.55},0).wait(1).to({x:228.05,y:282.9},0).wait(1).to({x:226.75,y:298.2},0).wait(1).to({x:225.5,y:313.5},0).wait(1).to({x:224.25,y:328.8},0).wait(1).to({x:223,y:344.15},0).wait(1).to({x:221.8,y:359.45},0).wait(1).to({x:220.65,y:374.75},0).wait(1).to({x:219.5,y:390.1},0).wait(1).to({x:218.35,y:405.4},0).wait(1).to({x:217.25,y:420.75},0).wait(1).to({x:216.2,y:436.05},0).wait(1).to({x:215.15,y:451.4},0).wait(1).to({x:214.15,y:466.75},0).wait(1).to({x:213.2,y:482.1},0).wait(1).to({x:212.35,y:497.45},0).wait(1).to({x:211.55,y:512.75},0).wait(1).to({x:210.85,y:528.15},0).wait(1).to({x:210.35,y:543.5},0).wait(1).to({x:210.2,y:558.85},0).wait(1).to({x:212.65,y:573.85},0).wait(1).to({x:223.25,y:577.15},0).wait(1).to({x:230.6,y:563.6},0).wait(1).to({x:232.3,y:548.5},0).wait(1).to({x:221.35,y:542.2},0).wait(1).to({x:208.05,y:549.55},0).wait(1).to({x:199.05,y:561.95},0).wait(1).to({x:192,y:575.6},0).wait(1).to({x:185.95,y:589.75},0).wait(1).to({x:180.5,y:604.1},0).wait(1).to({x:175.45,y:618.6},0).wait(1).to({x:170.75,y:633.25},0).wait(1).to({x:166.35,y:647.95},0).wait(1).to({x:162.15,y:662.75},0).wait(1).to({x:158.2,y:677.6},0).wait(1).to({x:154.4,y:692.5},0).wait(1).to({x:150.9,y:707.45},0).wait(1).to({x:147.9,y:722.55},0).to({_off:true},1).wait(34));

	// Layer_2_copy_copy_copy
	this.instance_17 = new lib.Symbol2("synched",0);
	this.instance_17.setTransform(26.7,241.3,1,1,0,0,0,-16,45.5);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(82).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:46.75,y:252.65},0).wait(1).to({x:44.55,y:297.1},0).wait(1).to({x:40.75,y:334.15},0).wait(1).to({x:35.6,y:364.85},0).wait(1).to({x:29.4,y:390},0).wait(1).to({x:22.3,y:410.3},0).wait(1).to({x:14.5,y:426.35},0).wait(1).to({x:6.15,y:438.65},0).wait(1).to({x:-2.5,y:447.6},0).wait(1).to({x:-11.5,y:453.55},0).wait(1).to({x:-20.65,y:456.9},0).wait(1).to({x:-29.85,y:457.85},0).wait(1).to({x:-39,y:456.75},0).wait(1).to({x:-47.95,y:453.75},0).wait(1).to({x:-56.65,y:449.2},0).wait(1).to({x:-64.95,y:443.25},0).wait(1).to({x:-72.8,y:436.15},0).wait(1).to({x:-80,y:428.05},0).wait(1).to({x:-86.45,y:419.25},0).wait(1).to({x:-92.05,y:409.85},0).wait(1).to({x:-96.65,y:400.2},0).wait(1).to({x:-100.05,y:390.4},0).wait(1).to({x:-102,y:380.8},0).wait(1).to({x:-102.4,y:371.65},0).wait(1).to({x:-100.9,y:363.25},0).wait(1).to({x:-97.15,y:356.05},0).wait(1).to({x:-90.8,y:350.4},0).wait(1).to({x:-81.4,y:346.95},0).wait(1).to({x:-48.4,y:342.35},0).wait(1).to({x:-34.55,y:342.65},0).wait(1).to({x:-25.75,y:344.55},0).wait(1).to({x:-19.7,y:347.55},0).wait(1).to({x:-15.3,y:351.4},0).wait(1).to({x:-12.15,y:356},0).wait(1).to({x:-9.85,y:361.25},0).wait(1).to({x:-8.2,y:367.2},0).wait(1).to({x:-7.05,y:373.8},0).wait(1).to({x:-6.35,y:381.05},0).wait(1).to({x:-5.95,y:389.05},0).wait(1).to({x:-5.8,y:397.75},0).wait(1).to({y:407.3},0).wait(1).to({x:-5.9,y:417.75},0).wait(1).to({x:-6.05,y:429.2},0).wait(1).to({x:-6.15,y:441.8},0).wait(1).to({y:455.75},0).wait(1).to({x:-5.95,y:471.3},0).wait(1).to({x:-5.4,y:488.85},0).wait(1).to({x:-4.35,y:508.95},0).wait(1).to({x:-2.5,y:532.6},0).wait(1).to({x:0.7,y:561.7},0).wait(1).to({x:6.55,y:600.85},0).wait(1).to({x:23.05,y:676.95},0).to({_off:true},1).wait(15));

	// Layer_4_copy_copy
	this.instance_18 = new lib.Symbol3("synched",0);
	this.instance_18.setTransform(169.7,215.45,1,1,0,0,0,-10.1,33.5);
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(82).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:155.5,y:234.5},0).wait(1).to({x:131.4,y:277.95},0).wait(1).to({x:109.85,y:315.8},0).wait(1).to({x:90.55,y:348.9},0).wait(1).to({x:73.15,y:377.75},0).wait(1).to({x:57.6,y:402.9},0).wait(1).to({x:43.6,y:424.65},0).wait(1).to({x:31.15,y:443.4},0).wait(1).to({x:20.05,y:459.4},0).wait(1).to({x:10.2,y:472.95},0).wait(1).to({x:1.65,y:484.2},0).wait(1).to({x:-5.85,y:493.4},0).wait(1).to({x:-12.25,y:500.65},0).wait(1).to({x:-17.65,y:506.15},0).wait(1).to({x:-22.05,y:510},0).wait(1).to({x:-25.5,y:512.35},0).wait(1).to({x:-28.05,y:513.3},0).wait(1).to({x:-29.65,y:513},0).wait(1).to({x:-30.4,y:511.5},0).wait(1).to({x:-30.25,y:508.9},0).wait(1).to({x:-29.2,y:505.3},0).wait(1).to({x:-27.3,y:500.8},0).wait(1).to({x:-24.5,y:495.5},0).wait(1).to({x:-20.8,y:489.5},0).wait(1).to({x:-16.15,y:482.9},0).wait(1).to({x:-10.5,y:475.8},0).wait(1).to({x:-3.8,y:468.3},0).wait(1).to({x:4,y:460.65},0).wait(1).to({x:19.45,y:444.85},0).wait(1).to({x:25.65,y:437.05},0).wait(1).to({x:29.35,y:431.6},0).wait(1).to({x:31.6,y:427.5},0).wait(1).to({x:32.8,y:424.4},0).wait(1).to({x:33.25,y:422.1},0).wait(1).to({x:33.05,y:420.5},0).wait(1).to({x:32.25,y:419.5},0).wait(1).to({x:30.95,y:419.1},0).wait(1).to({x:29.15,y:419.25},0).wait(1).to({x:26.95,y:420},0).wait(1).to({x:24.25,y:421.25},0).wait(1).to({x:21.1,y:423.15},0).wait(1).to({x:17.45,y:425.6},0).wait(1).to({x:13.4,y:428.7},0).wait(1).to({x:8.8,y:432.45},0).wait(1).to({x:3.7,y:436.95},0).wait(1).to({x:-1.95,y:442.25},0).wait(1).to({x:-8.3,y:448.45},0).wait(1).to({x:-15.35,y:455.7},0).wait(1).to({x:-23.25,y:464.15},0).wait(1).to({x:-32.15,y:474.05},0).wait(1).to({x:-42.25,y:485.7},0).wait(1).to({x:-53.95,y:499.7},0).wait(1).to({x:-67.75,y:516.9},0).wait(1).to({x:-84.85,y:539},0).wait(1).to({x:-108,y:570.2},0).wait(1).to({x:-154.15,y:636.1},0).to({_off:true},1).wait(11));

	// Layer_3_copy_copy
	this.instance_19 = new lib.Symbol4("synched",0);
	this.instance_19.setTransform(190.4,152.05,1,1,0,0,0,0.3,34.2);
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(89).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:292.5,y:200.35},0).wait(1).to({x:261,y:210.95},0).wait(1).to({x:237.75,y:221.6},0).wait(1).to({x:220.85,y:232.3},0).wait(1).to({x:208.95,y:243.05},0).wait(1).to({x:201.15,y:253.85},0).wait(1).to({x:196.65,y:264.7},0).wait(1).to({x:194.95,y:275.55},0).wait(1).to({x:195.6,y:286.45},0).wait(1).to({x:198.3,y:297.4},0).wait(1).to({x:202.65,y:308.35},0).wait(1).to({x:208.5,y:319.35},0).wait(1).to({x:215.6,y:330.4},0).wait(1).to({x:223.75,y:341.45},0).wait(1).to({x:232.8,y:352.5},0).wait(1).to({x:242.6,y:363.6},0).wait(1).to({x:253.05,y:374.75},0).wait(1).to({x:263.95,y:385.95},0).wait(1).to({x:275.25,y:397.1},0).wait(1).to({x:286.8,y:408.35},0).wait(1).to({x:298.55,y:419.6},0).wait(1).to({x:310.35,y:430.9},0).wait(1).to({x:322.1,y:442.2},0).wait(1).to({x:333.75,y:453.55},0).wait(1).to({x:345.15,y:464.95},0).wait(1).to({x:356.2,y:476.35},0).wait(1).to({x:366.85,y:487.85},0).wait(1).to({x:376.95,y:499.35},0).wait(1).to({x:386.4,y:510.9},0).wait(1).to({x:395.05,y:522.5},0).wait(1).to({x:402.8,y:534.1},0).wait(1).to({x:409.5,y:545.8},0).wait(1).to({x:414.95,y:557.55},0).wait(1).to({x:419,y:569.35},0).wait(1).to({x:421.45,y:581.2},0).wait(1).to({x:422.05,y:593.15},0).wait(1).to({x:420.5,y:605.2},0).wait(1).to({x:416.5,y:617.3},0).wait(1).to({x:409.65,y:629.5},0).wait(1).to({x:399.4,y:641.8},0).wait(1).to({x:385.2,y:654.25},0).wait(1).to({x:366.15,y:666.85},0).wait(1).to({x:341.25,y:679.6},0).wait(1).to({x:308.9,y:692.6},0).wait(1).to({x:266.9,y:705.9},0).wait(1).to({x:211.7,y:719.6},0).to({_off:true},1).wait(14));

	// Layer_2_copy_copy
	this.instance_20 = new lib.Symbol2("synched",0);
	this.instance_20.setTransform(533.15,267.35,1,1,0,0,0,0.4,49.4);
	this.instance_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(60).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:491.85,y:231.7},0).wait(1).to({x:454.6,y:241.1},0).wait(1).to({x:423.2,y:250},0).wait(1).to({x:396.2,y:258.6},0).wait(1).to({x:372.75,y:266.95},0).wait(1).to({x:352.15,y:275.05},0).wait(1).to({x:333.9,y:283},0).wait(1).to({x:317.7,y:290.8},0).wait(1).to({x:303.2,y:298.5},0).wait(1).to({x:290.15,y:306.1},0).wait(1).to({x:278.35,y:313.65},0).wait(1).to({x:267.65,y:321.15},0).wait(1).to({x:257.9,y:328.6},0).wait(1).to({x:248.95,y:336},0).wait(1).to({x:240.7,y:343.4},0).wait(1).to({x:233.1,y:350.8},0).wait(1).to({x:226,y:358.2},0).wait(1).to({x:219.35,y:365.6},0).wait(1).to({x:213.05,y:373},0).wait(1).to({x:207.05,y:380.45},0).wait(1).to({x:201.3,y:387.9},0).wait(1).to({x:195.7,y:395.45},0).wait(1).to({x:190.15,y:403},0).wait(1).to({x:184.7,y:410.65},0).wait(1).to({x:179.2,y:418.35},0).wait(1).to({x:173.65,y:426.1},0).wait(1).to({x:167.95,y:434},0).wait(1).to({x:162,y:441.95},0).wait(1).to({x:155.8,y:450},0).wait(1).to({x:149.25,y:458.2},0).wait(1).to({x:142.25,y:466.5},0).wait(1).to({x:134.75,y:474.95},0).wait(1).to({x:126.6,y:483.6},0).wait(1).to({x:117.8,y:492.4},0).wait(1).to({x:108.1,y:501.4},0).wait(1).to({x:97.45,y:510.65},0).wait(1).to({x:85.7,y:520.15},0).wait(1).to({x:72.6,y:529.95},0).wait(1).to({x:57.95,y:540.1},0).wait(1).to({x:41.5,y:550.6},0).wait(1).to({x:22.85,y:561.6},0).wait(1).to({x:1.6,y:573.1},0).wait(1).to({x:-22.95,y:585.3},0).wait(1).to({x:-51.6,y:598.35},0).wait(1).to({x:-85.65,y:612.45},0).wait(1).to({x:-127.15,y:628.05},0).to({_off:true},1).wait(43));

	// Layer_1_copy_copy
	this.instance_21 = new lib.Symbol1("synched",0);
	this.instance_21.setTransform(357.6,43.05,1,1,0,0,0,189.3,-123.2);
	this.instance_21._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(82).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:165.25,y:220.35},0).wait(1).to({x:155.05,y:257.9},0).wait(1).to({x:144.9,y:288.2},0).wait(1).to({x:134.75,y:312.85},0).wait(1).to({x:124.7,y:332.95},0).wait(1).to({x:114.7,y:349.3},0).wait(1).to({x:104.75,y:362.5},0).wait(1).to({x:94.95,y:373.15},0).wait(1).to({x:85.25,y:381.55},0).wait(1).to({x:75.65,y:388.15},0).wait(1).to({x:66.2,y:393.15},0).wait(1).to({x:56.9,y:396.8},0).wait(1).to({x:47.7,y:399.4},0).wait(1).to({x:38.7,y:401.05},0).wait(1).to({x:29.85,y:402},0).wait(1).to({x:21.15,y:402.35},0).wait(1).to({x:12.65,y:402.3},0).wait(1).to({x:4.4,y:401.95},0).wait(1).to({x:-3.7,y:401.45},0).wait(1).to({x:-11.55,y:400.95},0).wait(1).to({x:-19.2,y:400.55},0).wait(1).to({x:-26.6,y:400.35},0).wait(1).to({x:-33.7,y:400.55},0).wait(1).to({x:-40.55,y:401.2},0).wait(1).to({x:-47.1,y:402.55},0).wait(1).to({x:-53.3,y:404.6},0).wait(1).to({x:-59.2,y:407.6},0).wait(1).to({x:-64.7,y:411.7},0).wait(1).to({x:-69.8,y:417.05},0).wait(1).to({x:-74.45,y:423.9},0).wait(1).to({x:-78.6,y:432.4},0).wait(1).to({x:-82.25,y:442.9},0).wait(1).to({x:-85.35,y:455.6},0).wait(1).to({x:-87.75,y:470.85},0).wait(1).to({x:-89.45,y:489.1},0).wait(1).to({x:-90.3,y:510.85},0).wait(1).to({x:-90.2,y:536.7},0).wait(1).to({x:-89.05,y:567.35},0).wait(1).to({x:-86.55,y:603.9},0).wait(1).to({x:-82.5,y:647.6},0).wait(1).to({x:-76.5,y:700.35},0).wait(1).to({x:-68,y:764.95},0).to({_off:true},1).wait(25));

	// Layer_4_copy
	this.instance_22 = new lib.Symbol3("synched",0);
	this.instance_22.setTransform(137,211.45,1,1,0,0,0,-10.1,33.5);
	this.instance_22._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(72).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:122.45,y:230.5},0).wait(1).to({x:97.5,y:273.85},0).wait(1).to({x:74.6,y:311.7},0).wait(1).to({x:53.55,y:344.65},0).wait(1).to({x:34.1,y:373.4},0).wait(1).to({x:16.15,y:398.4},0).wait(1).to({x:-0.3,y:420},0).wait(1).to({x:-15.55,y:438.6},0).wait(1).to({x:-29.6,y:454.5},0).wait(1).to({x:-42.45,y:467.85},0).wait(1).to({x:-54.2,y:478.95},0).wait(1).to({x:-64.95,y:487.95},0).wait(1).to({x:-74.6,y:495},0).wait(1).to({x:-83.3,y:500.3},0).wait(1).to({x:-91,y:504},0).wait(1).to({x:-97.7,y:506.15},0).wait(1).to({x:-103.45,y:506.95},0).wait(1).to({x:-108.2,y:506.45},0).wait(1).to({x:-112,y:504.8},0).wait(1).to({x:-114.75,y:502.05},0).wait(1).to({x:-116.5,y:498.3},0).wait(1).to({x:-117.15,y:493.65},0).wait(1).to({x:-116.7,y:488.2},0).wait(1).to({x:-115.05,y:482.1},0).wait(1).to({x:-112.15,y:475.4},0).wait(1).to({x:-107.85,y:468.2},0).wait(1).to({x:-102,y:460.7},0).wait(1).to({x:-94.55,y:453},0).wait(1).to({x:-72.6,y:440.45},0).wait(1).to({x:-57.45,y:437.1},0).wait(1).to({x:-44.3,y:436.4},0).wait(1).to({x:-32.3,y:437.2},0).wait(1).to({x:-21.1,y:439.1},0).wait(1).to({x:-10.5,y:441.9},0).wait(1).to({x:-0.5,y:445.4},0).wait(1).to({x:8.95,y:449.55},0).wait(1).to({x:17.95,y:454.35},0).wait(1).to({x:26.6,y:459.7},0).wait(1).to({x:34.75,y:465.65},0).wait(1).to({x:42.5,y:472.2},0).wait(1).to({x:49.8,y:479.3},0).wait(1).to({x:56.65,y:487},0).wait(1).to({x:63,y:495.3},0).wait(1).to({x:68.9,y:504.35},0).wait(1).to({x:74.2,y:514.05},0).wait(1).to({x:78.9,y:524.6},0).wait(1).to({x:82.95,y:536},0).wait(1).to({x:86.25,y:548.45},0).wait(1).to({x:88.65,y:562.05},0).wait(1).to({x:89.95,y:577.05},0).wait(1).to({y:593.8},0).wait(1).to({x:88.3,y:612.8},0).wait(1).to({x:84.25,y:634.9},0).wait(1).to({x:76.6,y:661.75},0).wait(1).to({x:62.35,y:697.4},0).wait(1).to({x:22.75,y:766.55},0).to({_off:true},1).wait(21));

	// Layer_3_copy
	this.instance_23 = new lib.Symbol4("synched",0);
	this.instance_23.setTransform(96.8,63.55,1,1,0,0,0,0.3,34.2);
	this.instance_23._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(68).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:197.95,y:112.25},0).wait(1).to({x:163.85,y:123.9},0).wait(1).to({x:137.05,y:136.05},0).wait(1).to({x:115.6,y:148.65},0).wait(1).to({x:98.55,y:161.55},0).wait(1).to({x:84.95,y:174.75},0).wait(1).to({x:74.25,y:188.2},0).wait(1).to({x:65.95,y:201.8},0).wait(1).to({x:59.7,y:215.55},0).wait(1).to({x:55.15,y:229.5},0).wait(1).to({x:52.1,y:243.55},0).wait(1).to({x:50.25,y:257.75},0).wait(1).to({x:49.5,y:272},0).wait(1).to({x:49.7,y:286.35},0).wait(1).to({x:50.6,y:300.85},0).wait(1).to({x:52.15,y:315.35},0).wait(1).to({x:54.25,y:329.95},0).wait(1).to({x:56.75,y:344.6},0).wait(1).to({x:59.55,y:359.35},0).wait(1).to({x:62.6,y:374.1},0).wait(1).to({x:65.75,y:388.9},0).wait(1).to({x:68.95,y:403.75},0).wait(1).to({x:72.1,y:418.65},0).wait(1).to({x:75.15,y:433.6},0).wait(1).to({x:77.95,y:448.55},0).wait(1).to({x:80.45,y:463.5},0).wait(1).to({x:82.6,y:478.55},0).wait(1).to({x:84.2,y:493.55},0).wait(1).to({x:85.2,y:508.6},0).wait(1).to({x:85.55,y:523.65},0).wait(1).to({x:85.05,y:538.7},0).wait(1).to({x:83.6,y:553.75},0).wait(1).to({x:81.1,y:568.85},0).wait(1).to({x:77.3,y:583.9},0).wait(1).to({x:72.1,y:598.95},0).wait(1).to({x:65.25,y:613.95},0).wait(1).to({x:56.5,y:629},0).wait(1).to({x:45.55,y:643.95},0).wait(1).to({x:32.1,y:658.9},0).wait(1).to({x:15.65,y:673.8},0).wait(1).to({x:-4.35,y:688.65},0).wait(1).to({x:-28.55,y:703.4},0).wait(1).to({x:-58,y:718.05},0).wait(1).to({x:-94,y:732.55},0).wait(1).to({x:-138.5,y:746.9},0).wait(1).to({x:-194.75,y:761},0).to({_off:true},1).wait(35));

	// Layer_2_copy
	this.instance_24 = new lib.Symbol2("synched",0);
	this.instance_24.setTransform(30.35,275.1,1,1,0,0,0,0.4,49.4);
	this.instance_24._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(81).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:-9.25,y:239.85},0).wait(1).to({x:-42.25,y:250.4},0).wait(1).to({x:-67.55,y:260.95},0).wait(1).to({x:-86.95,y:271.6},0).wait(1).to({x:-101.7,y:282.25},0).wait(1).to({x:-112.6,y:292.9},0).wait(1).to({x:-120.4,y:303.65},0).wait(1).to({x:-125.5,y:314.4},0).wait(1).to({x:-128.4,y:325.2},0).wait(1).to({x:-129.35,y:336},0).wait(1).to({x:-128.6,y:346.85},0).wait(1).to({x:-126.45,y:357.8},0).wait(1).to({x:-123.05,y:368.7},0).wait(1).to({x:-118.55,y:379.7},0).wait(1).to({x:-113.15,y:390.75},0).wait(1).to({x:-106.9,y:401.8},0).wait(1).to({x:-100,y:412.9},0).wait(1).to({x:-92.55,y:424.05},0).wait(1).to({x:-84.6,y:435.3},0).wait(1).to({x:-76.25,y:446.55},0).wait(1).to({x:-67.65,y:457.85},0).wait(1).to({x:-58.8,y:469.2},0).wait(1).to({x:-49.85,y:480.6},0).wait(1).to({x:-40.85,y:492.1},0).wait(1).to({x:-31.9,y:503.6},0).wait(1).to({x:-23.1,y:515.25},0).wait(1).to({x:-14.5,y:526.9},0).wait(1).to({x:-6.15,y:538.65},0).wait(1).to({x:1.75,y:550.45},0).wait(1).to({x:9.15,y:562.35},0).wait(1).to({x:16,y:574.35},0).wait(1).to({x:22.15,y:586.45},0).wait(1).to({x:27.45,y:598.65},0).wait(1).to({x:31.75,y:610.95},0).wait(1).to({x:34.95,y:623.4},0).wait(1).to({x:36.85,y:635.95},0).wait(1).to({x:37.15,y:648.7},0).wait(1).to({x:35.7,y:661.55},0).wait(1).to({x:32.15,y:674.65},0).wait(1).to({x:26.15,y:687.95},0).wait(1).to({x:17.15,y:701.5},0).wait(1).to({x:4.6,y:715.35},0).wait(1).to({x:-12.35,y:729.55},0).wait(1).to({x:-34.85,y:744.25},0).wait(1).to({x:-64.65,y:759.45},0).wait(1).to({x:-104.5,y:775.5},0).to({_off:true},1).wait(22));

	// Layer_1_copy
	this.instance_25 = new lib.Symbol1("synched",0);
	this.instance_25.setTransform(360.95,146.45,1,1,0,0,0,189.3,-123.2);
	this.instance_25._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(63).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:167.75,y:291.75},0).wait(1).to({x:155.1,y:305.5},0).wait(1).to({x:142.05,y:318.85},0).wait(1).to({x:128.8,y:332.05},0).wait(1).to({x:115.4,y:345.1},0).wait(1).to({x:101.95,y:358.05},0).wait(1).to({x:88.35,y:370.9},0).wait(1).to({x:74.7,y:383.65},0).wait(1).to({x:60.95,y:396.3},0).wait(1).to({x:47.1,y:408.9},0).wait(1).to({x:33.25,y:421.4},0).wait(1).to({x:19.25,y:433.8},0).wait(1).to({x:5.25,y:446.1},0).wait(1).to({x:-8.95,y:458.3},0).wait(1).to({x:-23.25,y:470.3},0).wait(1).to({x:-37.75,y:482.1},0).wait(1).to({x:-52.55,y:493.55},0).wait(1).to({x:-67.95,y:504.1},0).wait(1).to({x:-85.85,y:507.9},0).wait(1).to({x:-104.35,y:505.5},0).wait(1).to({x:-120.95,y:497.3},0).wait(1).to({x:-135.7,y:485.8},0).wait(1).to({x:-149.85,y:473.65},0).wait(1).to({x:-163.65,y:461.05},0).wait(1).to({x:-179,y:450.4},0).wait(1).to({x:-192.45,y:461.05},0).wait(1).to({x:-195.1,y:479.45},0).wait(1).to({x:-195.15,y:498.1},0).wait(1).to({x:-194.6,y:516.8},0).wait(1).to({x:-193.7,y:535.5},0).wait(1).to({x:-192.35,y:554.1},0).wait(1).to({x:-190.45,y:572.7},0).wait(1).to({x:-187.8,y:591.2},0).wait(1).to({x:-184.9,y:609.7},0).wait(1).to({x:-181.9,y:628.1},0).wait(1).to({x:-178.8,y:646.55},0).wait(1).to({x:-175.6,y:664.95},0).wait(1).to({x:-172.4,y:683.35},0).wait(1).to({x:-169.1,y:701.8},0).wait(1).to({x:-165.8,y:720.2},0).wait(1).to({x:-162.45,y:738.55},0).wait(1).to({x:-159.1,y:756.95},0).wait(1).to({x:-155.7,y:775.35},0).wait(1).to({x:-152.25,y:793.7},0).wait(1).to({x:-148.8,y:812.05},0).wait(1).to({x:-145.3,y:830.45},0).to({_off:true},1).wait(40));

	// Layer_4_copy
	this.instance_26 = new lib.Symbol3("synched",0);
	this.instance_26.setTransform(156.45,219.75,1,1,0,0,0,-10.1,33.5);
	this.instance_26._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(30).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:141.85,y:238.75},0).wait(1).to({x:116.6,y:282},0).wait(1).to({x:93.3,y:319.65},0).wait(1).to({x:71.7,y:352.45},0).wait(1).to({x:51.65,y:380.9},0).wait(1).to({x:33.05,y:405.6},0).wait(1).to({x:15.75,y:426.9},0).wait(1).to({x:-0.25,y:445.15},0).wait(1).to({x:-15.15,y:460.65},0).wait(1).to({x:-28.9,y:473.6},0).wait(1).to({x:-41.6,y:484.3},0).wait(1).to({x:-53.3,y:492.9},0).wait(1).to({x:-63.9,y:499.55},0).wait(1).to({x:-73.55,y:504.45},0).wait(1).to({x:-82.25,y:507.75},0).wait(1).to({x:-89.9,y:509.5},0).wait(1).to({x:-96.6,y:509.85},0).wait(1).to({x:-102.3,y:509},0).wait(1).to({x:-107,y:506.9},0).wait(1).to({x:-110.6,y:503.8},0).wait(1).to({x:-113.15,y:499.7},0).wait(1).to({x:-114.6,y:494.75},0).wait(1).to({x:-114.8,y:489},0).wait(1).to({x:-113.8,y:482.65},0).wait(1).to({x:-111.35,y:475.7},0).wait(1).to({x:-107.45,y:468.35},0).wait(1).to({x:-101.95,y:460.7},0).wait(1).to({x:-94.55,y:453},0).wait(1).to({x:-75.05,y:439.95},0).wait(1).to({x:-63.65,y:436.35},0).wait(1).to({x:-54.65,y:435.5},0).wait(1).to({x:-46.95,y:436.3},0).wait(1).to({x:-40.25,y:438.25},0).wait(1).to({x:-34.35,y:441.2},0).wait(1).to({x:-29.1,y:444.95},0).wait(1).to({x:-24.4,y:449.4},0).wait(1).to({x:-20.3,y:454.6},0).wait(1).to({x:-16.65,y:460.45},0).wait(1).to({x:-13.6,y:466.95},0).wait(1).to({x:-11,y:474.15},0).wait(1).to({x:-9,y:482.05},0).wait(1).to({x:-7.5,y:490.7},0).wait(1).to({x:-6.6,y:500.15},0).wait(1).to({x:-6.35,y:510.45},0).wait(1).to({x:-6.85,y:521.7},0).wait(1).to({x:-8.1,y:534},0).wait(1).to({x:-10.3,y:547.6},0).wait(1).to({x:-13.6,y:562.7},0).wait(1).to({x:-18.2,y:579.6},0).wait(1).to({x:-24.55,y:598.9},0).wait(1).to({x:-33.3,y:621.45},0).wait(1).to({x:-45.65,y:648.95},0).wait(1).to({x:-64.65,y:685.65},0).wait(1).to({x:-108.6,y:756.7},0).to({_off:true},1).wait(65));

	// Layer_3_copy
	this.instance_27 = new lib.Symbol4("synched",0);
	this.instance_27.setTransform(63.2,69.7,1,1,0,0,0,0.3,34.2);
	this.instance_27._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(69).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:164.65,y:118.45},0).wait(1).to({x:131.85,y:130.25},0).wait(1).to({x:107.2,y:142.7},0).wait(1).to({x:89,y:155.65},0).wait(1).to({x:76.05,y:169},0).wait(1).to({x:67.35,y:182.7},0).wait(1).to({x:62.25,y:196.7},0).wait(1).to({x:60.15,y:210.95},0).wait(1).to({x:60.6,y:225.45},0).wait(1).to({x:63.15,y:240.15},0).wait(1).to({x:67.6,y:255},0).wait(1).to({x:73.55,y:270},0).wait(1).to({x:80.85,y:285.1},0).wait(1).to({x:89.25,y:300.4},0).wait(1).to({x:98.5,y:315.75},0).wait(1).to({x:108.5,y:331.2},0).wait(1).to({x:119.1,y:346.75},0).wait(1).to({x:130.05,y:362.35},0).wait(1).to({x:141.25,y:378.05},0).wait(1).to({x:152.55,y:393.75},0).wait(1).to({x:163.85,y:409.55},0).wait(1).to({x:175,y:425.4},0).wait(1).to({x:185.8,y:441.25},0).wait(1).to({x:196.2,y:457.15},0).wait(1).to({x:206,y:473.05},0).wait(1).to({x:215.05,y:489},0).wait(1).to({x:223.2,y:504.95},0).wait(1).to({x:230.25,y:520.85},0).wait(1).to({x:236,y:536.8},0).wait(1).to({x:240.3,y:552.7},0).wait(1).to({x:242.85,y:568.6},0).wait(1).to({x:243.4,y:584.45},0).wait(1).to({x:241.65,y:600.2},0).wait(1).to({x:237.25,y:615.95},0).wait(1).to({x:229.7,y:631.6},0).wait(1).to({x:218.6,y:647.15},0).wait(1).to({x:203.2,y:662.6},0).wait(1).to({x:182.75,y:677.9},0).wait(1).to({x:156.15,y:693},0).wait(1).to({x:122.1,y:707.9},0).wait(1).to({x:78.45,y:722.45},0).wait(1).to({x:22.4,y:736.65},0).to({_off:true},1).wait(38));

	// Layer_2_copy
	this.instance_28 = new lib.Symbol2("synched",0);
	this.instance_28.setTransform(177.25,274.8,1,1,0,0,0,0.4,49.4);
	this.instance_28._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(25).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:137.2,y:239.55},0).wait(1).to({x:103.55,y:250},0).wait(1).to({x:77.75,y:260.5},0).wait(1).to({x:58.2,y:271.05},0).wait(1).to({x:43.7,y:281.6},0).wait(1).to({x:33.35,y:292.15},0).wait(1).to({x:26.5,y:302.75},0).wait(1).to({x:22.6,y:313.4},0).wait(1).to({x:21.2,y:324.1},0).wait(1).to({x:22,y:334.8},0).wait(1).to({x:24.65,y:345.55},0).wait(1).to({x:28.95,y:356.4},0).wait(1).to({x:34.6,y:367.25},0).wait(1).to({x:41.4,y:378.15},0).wait(1).to({x:49.2,y:389.1},0).wait(1).to({x:57.9,y:400.1},0).wait(1).to({x:67.25,y:411.15},0).wait(1).to({x:77.15,y:422.3},0).wait(1).to({x:87.45,y:433.45},0).wait(1).to({x:98.05,y:444.7},0).wait(1).to({x:108.85,y:456.05},0).wait(1).to({x:119.65,y:467.45},0).wait(1).to({x:130.45,y:478.9},0).wait(1).to({x:141,y:490.45},0).wait(1).to({x:151.25,y:502.1},0).wait(1).to({x:161.05,y:513.85},0).wait(1).to({x:170.3,y:525.7},0).wait(1).to({x:178.8,y:537.65},0).wait(1).to({x:186.4,y:549.75},0).wait(1).to({x:192.95,y:561.95},0).wait(1).to({x:198.3,y:574.3},0).wait(1).to({x:202.1,y:586.8},0).wait(1).to({x:204.25,y:599.45},0).wait(1).to({x:204.35,y:612.3},0).wait(1).to({x:202.1,y:625.4},0).wait(1).to({x:197.05,y:638.7},0).wait(1).to({x:188.75,y:652.3},0).wait(1).to({x:176.5,y:666.2},0).wait(1).to({x:159.5,y:680.5},0).wait(1).to({x:136.6,y:695.25},0).wait(1).to({x:106.25,y:710.55},0).wait(1).to({x:66.1,y:726.65},0).to({_off:true},1).wait(82));

	// Layer_1_copy
	this.instance_29 = new lib.Symbol1("synched",0);
	this.instance_29.setTransform(374.55,243.5,1,1,0,0,0,7,7.9);
	this.instance_29._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(35).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:384.65,y:262.8},0).wait(1).to({x:395.8,y:282.5},0).wait(1).to({x:405.8,y:302.8},0).wait(1).to({x:413.4,y:324.05},0).wait(1).to({x:415.75,y:346.45},0).wait(1).to({x:406.65,y:366.8},0).wait(1).to({x:393.3,y:385.05},0).wait(1).to({x:378.9,y:402.5},0).wait(1).to({x:362.95,y:418.55},0).wait(1).to({x:343.45,y:429.55},0).wait(1).to({x:321.75,y:435.95},0).wait(1).to({x:299.6,y:440.55},0).wait(1).to({x:277.05,y:442},0).wait(1).to({x:254.5,y:440.2},0).wait(1).to({x:232.1,y:437.3},0).wait(1).to({x:209.8,y:433.45},0).wait(1).to({x:187.55,y:429.4},0).wait(1).to({x:165.3,y:425.3},0).wait(1).to({x:142.95,y:421.55},0).wait(1).to({x:120.5,y:418.55},0).wait(1).to({x:98.05,y:416.25},0).wait(1).to({x:75.4},0).wait(1).to({x:52.8,y:417.1},0).wait(1).to({x:30.25,y:418.8},0).wait(1).to({x:7.8,y:421.75},0).wait(1).to({x:-13.95,y:427.55},0).wait(1).to({x:-35.05,y:435.8},0).wait(1).to({x:-55.65,y:445.1},0).wait(1).to({x:-75.75,y:455.4},0).wait(1).to({x:-95.3,y:466.9},0).wait(1).to({x:-113.35,y:480.35},0).wait(1).to({x:-120.65,y:501.6},0).wait(1).to({x:-122.85,y:524.1},0).wait(1).to({x:-122.05,y:546.7},0).wait(1).to({x:-118.8,y:569.05},0).wait(1).to({x:-110.5,y:589.85},0).wait(1).to({x:-95.25,y:606.55},0).wait(1).to({x:-78.05,y:621.2},0).wait(1).to({x:-59.9,y:634.75},0).wait(1).to({x:-41.15,y:647.4},0).wait(1).to({x:-21.85,y:659.2},0).wait(1).to({x:-2,y:670.05},0).to({_off:true},1).wait(72));

	// Layer_2_copy_copy
	this.instance_30 = new lib.Symbol2("synched",0);
	this.instance_30.setTransform(149.35,259.75,1,1,0,0,0,-16,45.5);
	this.instance_30._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(58).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:168.85,y:271},0).wait(1).to({x:165,y:315.2},0).wait(1).to({x:158.65,y:351.9},0).wait(1).to({x:150.25,y:382.1},0).wait(1).to({x:140.15,y:406.65},0).wait(1).to({x:128.7,y:426.3},0).wait(1).to({x:116.1,y:441.65},0).wait(1).to({x:102.65,y:453.15},0).wait(1).to({x:88.5,y:461.3},0).wait(1).to({x:73.8,y:466.4},0).wait(1).to({x:58.8,y:468.85},0).wait(1).to({x:43.6,y:468.9},0).wait(1).to({x:28.4,y:466.85},0).wait(1).to({x:13.3,y:463},0).wait(1).to({x:-1.45,y:457.5},0).wait(1).to({x:-15.85,y:450.65},0).wait(1).to({x:-29.65,y:442.65},0).wait(1).to({x:-42.75,y:433.7},0).wait(1).to({x:-54.9,y:424},0).wait(1).to({x:-65.9,y:413.8},0).wait(1).to({x:-75.65,y:403.35},0).wait(1).to({x:-83.8,y:392.85},0).wait(1).to({x:-90.15,y:382.6},0).wait(1).to({x:-94.4,y:372.85},0).wait(1).to({x:-96.1,y:364},0).wait(1).to({x:-94.9,y:356.4},0).wait(1).to({x:-90.25,y:350.5},0).wait(1).to({x:-81.4,y:346.95},0).wait(1).to({x:-38.25,y:344.45},0).wait(1).to({x:-10.15,y:347.65},0).wait(1).to({x:13.9,y:352.75},0).wait(1).to({x:35.85,y:359.05},0).wait(1).to({x:56.4,y:366.25},0).wait(1).to({x:76.05,y:374.2},0).wait(1).to({x:94.95,y:382.9},0).wait(1).to({x:113.3,y:392.3},0).wait(1).to({x:131.25,y:402.35},0).wait(1).to({x:148.85,y:413.1},0).wait(1).to({x:166.15,y:424.6},0).wait(1).to({x:183.25,y:436.8},0).wait(1).to({x:200.2,y:449.85},0).wait(1).to({x:217,y:463.8},0).wait(1).to({x:233.75,y:478.75},0).wait(1).to({x:250.45,y:494.8},0).wait(1).to({x:267.15,y:512.2},0).wait(1).to({x:284,y:531.2},0).wait(1).to({x:300.95,y:552.1},0).wait(1).to({x:318.2,y:575.55},0).wait(1).to({x:335.9,y:602.5},0).wait(1).to({x:354.45,y:634.75},0).wait(1).to({x:374.6,y:676.85},0).wait(1).to({x:401.25,y:755.05},0).to({_off:true},1).wait(39));

	// Layer_4_copy
	this.instance_31 = new lib.Symbol3("synched",0);
	this.instance_31.setTransform(362.7,212.15,1,1,0,0,0,-10.1,33.5);
	this.instance_31._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(38).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:347.55,y:231.25},0).wait(1).to({x:320.9,y:274.7},0).wait(1).to({x:295.35,y:312.65},0).wait(1).to({x:270.9,y:345.8},0).wait(1).to({x:247.5,y:374.8},0).wait(1).to({x:225.05,y:400},0).wait(1).to({x:203.55,y:421.9},0).wait(1).to({x:182.95,y:440.8},0).wait(1).to({x:163.3,y:456.95},0).wait(1).to({x:144.55,y:470.65},0).wait(1).to({x:126.7,y:482.05},0).wait(1).to({x:109.8,y:491.4},0).wait(1).to({x:93.8,y:498.85},0).wait(1).to({x:78.75,y:504.5},0).wait(1).to({x:64.75,y:508.5},0).wait(1).to({x:51.7,y:511.05},0).wait(1).to({x:39.75,y:512.15},0).wait(1).to({x:28.9,y:512},0).wait(1).to({x:19.25,y:510.65},0).wait(1).to({x:10.85,y:508.2},0).wait(1).to({x:3.8,y:504.75},0).wait(1).to({x:-1.8,y:500.4},0).wait(1).to({x:-5.85,y:495.2},0).wait(1).to({x:-8.2,y:489.3},0).wait(1).to({x:-8.65,y:482.75},0).wait(1).to({x:-6.95,y:475.75},0).wait(1).to({x:-2.85,y:468.3},0).wait(1).to({x:4,y:460.65},0).wait(1).to({x:25.2,y:447.6},0).wait(1).to({x:39.35,y:443.55},0).wait(1).to({x:51.5,y:442.1},0).wait(1).to({x:62.45},0).wait(1).to({x:72.55,y:443.25},0).wait(1).to({x:82,y:445.2},0).wait(1).to({x:90.9,y:447.9},0).wait(1).to({x:99.25,y:451.25},0).wait(1).to({x:107.2,y:455.25},0).wait(1).to({x:114.65,y:459.8},0).wait(1).to({x:121.7,y:464.9},0).wait(1).to({x:128.3,y:470.6},0).wait(1).to({x:134.45,y:476.85},0).wait(1).to({x:140.15,y:483.75},0).wait(1).to({x:145.4,y:491.25},0).wait(1).to({x:150.15,y:499.4},0).wait(1).to({x:154.3,y:508.35},0).wait(1).to({x:157.9,y:518.05},0).wait(1).to({x:160.8,y:528.6},0).wait(1).to({x:162.95,y:540.25},0).wait(1).to({x:164.2,y:553},0).wait(1).to({x:164.45,y:567.25},0).wait(1).to({x:163.35,y:583.2},0).wait(1).to({x:160.55,y:601.4},0).wait(1).to({x:155.45,y:622.75},0).wait(1).to({x:146.8,y:648.8},0).wait(1).to({x:131.55,y:683.75},0).wait(1).to({x:91.25,y:752.4},0).to({_off:true},1).wait(55));

	// Layer_3_copy
	this.instance_32 = new lib.Symbol4("synched",0);
	this.instance_32.setTransform(81.15,160.45,1,1,0,0,0,0.3,34.2);
	this.instance_32._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(23).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:182.55,y:208.9},0).wait(1).to({x:149.2,y:219.85},0).wait(1).to({x:123.4,y:231.05},0).wait(1).to({x:103.25,y:242.4},0).wait(1).to({x:87.6,y:253.9},0).wait(1).to({x:75.65,y:265.55},0).wait(1).to({x:66.7,y:277.25},0).wait(1).to({x:60.25,y:289.1},0).wait(1).to({x:55.95,y:301},0).wait(1).to({x:53.4,y:312.95},0).wait(1).to({x:52.45,y:325},0).wait(1).to({x:52.75,y:337.1},0).wait(1).to({x:54.2,y:349.25},0).wait(1).to({x:56.65,y:361.45},0).wait(1).to({x:59.85,y:373.7},0).wait(1).to({x:63.7,y:386},0).wait(1).to({x:68.15,y:398.35},0).wait(1).to({x:73,y:410.75},0).wait(1).to({x:78.2,y:423.15},0).wait(1).to({x:83.6,y:435.6},0).wait(1).to({x:89.2,y:448.1},0).wait(1).to({x:94.8,y:460.65},0).wait(1).to({x:100.35,y:473.2},0).wait(1).to({x:105.8,y:485.8},0).wait(1).to({x:111.05,y:498.45},0).wait(1).to({x:115.95,y:511.1},0).wait(1).to({x:120.45,y:523.8},0).wait(1).to({x:124.45,y:536.5},0).wait(1).to({x:127.85,y:549.3},0).wait(1).to({x:130.5,y:562.1},0).wait(1).to({x:132.3,y:574.9},0).wait(1).to({x:133.15,y:587.75},0).wait(1).to({x:132.85,y:600.65},0).wait(1).to({x:131.3,y:613.6},0).wait(1).to({x:128.25,y:626.6},0).wait(1).to({x:123.45,y:639.6},0).wait(1).to({x:116.75,y:652.65},0).wait(1).to({x:107.75,y:665.75},0).wait(1).to({x:96.15,y:678.9},0).wait(1).to({x:81.45,y:692.15},0).wait(1).to({x:63.05,y:705.4},0).wait(1).to({x:40.3,y:718.75},0).wait(1).to({x:12.15,y:732.2},0).wait(1).to({x:-22.8,y:745.7},0).wait(1).to({x:-66.65,y:759.35},0).wait(1).to({x:-122.6,y:773.2},0).to({_off:true},1).wait(80));

	// Layer_2_copy
	this.instance_33 = new lib.Symbol2("synched",0);
	this.instance_33.setTransform(-21.85,241.5,1,1,0,0,0,0.4,49.4);
	this.instance_33._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(60).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:-61.3,y:206.35},0).wait(1).to({x:-93.85,y:217.2},0).wait(1).to({x:-118.55,y:228.15},0).wait(1).to({x:-137.2,y:239.25},0).wait(1).to({x:-151.05,y:250.45},0).wait(1).to({x:-161.05,y:261.75},0).wait(1).to({x:-167.75,y:273.15},0).wait(1).to({x:-171.8,y:284.6},0).wait(1).to({x:-173.5,y:296.15},0).wait(1).to({x:-173.25,y:307.75},0).wait(1).to({x:-171.3,y:319.4},0).wait(1).to({x:-167.85,y:331.15},0).wait(1).to({x:-163.15,y:342.9},0).wait(1).to({x:-157.3,y:354.75},0).wait(1).to({x:-150.55,y:366.65},0).wait(1).to({x:-142.95,y:378.6},0).wait(1).to({x:-134.65,y:390.6},0).wait(1).to({x:-125.8,y:402.7},0).wait(1).to({x:-116.4,y:414.8},0).wait(1).to({x:-106.65,y:426.95},0).wait(1).to({x:-96.6,y:439.2},0).wait(1).to({x:-86.35,y:451.45},0).wait(1).to({x:-75.95,y:463.8},0).wait(1).to({x:-65.55,y:476.2},0).wait(1).to({x:-55.15,y:488.65},0).wait(1).to({x:-44.9,y:501.2},0).wait(1).to({x:-34.85,y:513.8},0).wait(1).to({x:-25.15,y:526.45},0).wait(1).to({x:-15.8,y:539.15},0).wait(1).to({x:-7,y:551.95},0).wait(1).to({x:1.25,y:564.85},0).wait(1).to({x:8.7,y:577.8},0).wait(1).to({x:15.35,y:590.85},0).wait(1).to({x:20.95,y:604},0).wait(1).to({x:25.45,y:617.25},0).wait(1).to({x:28.55,y:630.65},0).wait(1).to({x:30.1,y:644.1},0).wait(1).to({x:29.8,y:657.75},0).wait(1).to({x:27.35,y:671.55},0).wait(1).to({x:22.35,y:685.5},0).wait(1).to({x:14.35,y:699.7},0).wait(1).to({x:2.7,y:714.1},0).wait(1).to({x:-13.55,y:728.8},0).wait(1).to({x:-35.45,y:743.85},0).wait(1).to({x:-64.85,y:759.35},0).wait(1).to({x:-104.5,y:775.5},0).to({_off:true},1).wait(43));

	// Layer_1_copy
	this.instance_34 = new lib.Symbol1("synched",0);
	this.instance_34.setTransform(383.9,35.7,1,1,0,0,0,189.3,-123.2);
	this.instance_34._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(33).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:192.2,y:212.9},0).wait(1).to({x:183.7,y:250.2},0).wait(1).to({x:176.05,y:280.2},0).wait(1).to({x:169.05,y:304.4},0).wait(1).to({x:162.65,y:323.95},0).wait(1).to({x:156.75,y:339.75},0).wait(1).to({x:151.25,y:352.35},0).wait(1).to({x:146.2,y:362.3},0).wait(1).to({x:141.5,y:370},0).wait(1).to({x:137.1,y:375.85},0).wait(1).to({x:133.05,y:380.1},0).wait(1).to({x:129.3,y:383},0).wait(1).to({x:125.85,y:384.75},0).wait(1).to({x:122.65,y:385.6},0).wait(1).to({x:119.75,y:385.75},0).wait(1).to({x:117.05,y:385.25},0).wait(1).to({x:114.65,y:384.35},0).wait(1).to({x:112.45,y:383.15},0).wait(1).to({x:110.55,y:381.8},0).wait(1).to({x:108.85,y:380.4},0).wait(1).to({x:107.45,y:379.1},0).wait(1).to({x:106.25,y:378.05},0).wait(1).to({x:105.3,y:377.4},0).wait(1).to({x:104.65,y:377.2},0).wait(1).to({x:104.2,y:377.65},0).wait(1).to({x:104.1,y:378.85},0).wait(1).to({x:104.2,y:381.05},0).wait(1).to({x:104.65,y:384.3},0).wait(1).to({x:105.35,y:388.85},0).wait(1).to({x:106.4,y:394.85},0).wait(1).to({x:107.8,y:402.6},0).wait(1).to({x:109.6,y:412.3},0).wait(1).to({x:111.75,y:424.3},0).wait(1).to({x:114.3,y:438.85},0).wait(1).to({x:117.35,y:456.45},0).wait(1).to({x:120.95,y:477.55},0).wait(1).to({x:125.1,y:502.8},0).wait(1).to({x:129.95,y:533},0).wait(1).to({x:135.6,y:569.05},0).wait(1).to({x:142.15,y:612.4},0).wait(1).to({x:149.85,y:664.9},0).wait(1).to({x:159.05,y:729.45},0).to({_off:true},1).wait(74));

	// Layer_4
	this.instance_35 = new lib.Symbol3("synched",0);
	this.instance_35.setTransform(147,217.6,1,1,0,0,0,-10.1,33.5);
	this.instance_35._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(15).to({_off:false},0).wait(1).to({regX:2.7,regY:2.7,x:132.4,y:236.6},0).wait(1).to({x:107.35,y:279.9},0).wait(1).to({x:84.2,y:317.6},0).wait(1).to({x:62.85,y:350.4},0).wait(1).to({x:43.15,y:378.95},0).wait(1).to({x:24.85,y:403.75},0).wait(1).to({x:7.9,y:425.1},0).wait(1).to({x:-7.7,y:443.45},0).wait(1).to({x:-22.15,y:459.05},0).wait(1).to({x:-35.5,y:472.1},0).wait(1).to({x:-47.75,y:482.9},0).wait(1).to({x:-58.95,y:491.6},0).wait(1).to({x:-69.1,y:498.4},0).wait(1).to({x:-78.3,y:503.4},0).wait(1).to({x:-86.5,y:506.75},0).wait(1).to({x:-93.7,y:508.65},0).wait(1).to({x:-99.95,y:509.1},0).wait(1).to({x:-105.15,y:508.35},0).wait(1).to({x:-109.4,y:506.35},0).wait(1).to({x:-112.65,y:503.35},0).wait(1).to({x:-114.8,y:499.35},0).wait(1).to({x:-115.85,y:494.45},0).wait(1).to({x:-115.75,y:488.8},0).wait(1).to({x:-114.4,y:482.5},0).wait(1).to({x:-111.75,y:475.65},0).wait(1).to({x:-107.65,y:468.3},0).wait(1).to({x:-101.95,y:460.7},0).wait(1).to({x:-94.55,y:453},0).wait(1).to({x:-72.3,y:440.35},0).wait(1).to({x:-56.85,y:436.85},0).wait(1).to({x:-43.35,y:436},0).wait(1).to({x:-30.95,y:436.65},0).wait(1).to({x:-19.35,y:438.4},0).wait(1).to({x:-8.4,y:441},0).wait(1).to({x:2,y:444.35},0).wait(1).to({x:11.85,y:448.4},0).wait(1).to({x:21.3,y:453},0).wait(1).to({x:30.3,y:458.2},0).wait(1).to({x:38.9,y:464},0).wait(1).to({x:47.05,y:470.35},0).wait(1).to({x:54.75,y:477.3},0).wait(1).to({x:62,y:484.85},0).wait(1).to({x:68.8,y:493},0).wait(1).to({x:75.05,y:501.85},0).wait(1).to({x:80.8,y:511.4},0).wait(1).to({x:85.95,y:521.8},0).wait(1).to({x:90.4,y:533.05},0).wait(1).to({x:94.05,y:545.3},0).wait(1).to({x:96.85,y:558.75},0).wait(1).to({x:98.6,y:573.6},0).wait(1).to({x:99,y:590.2},0).wait(1).to({x:97.7,y:609.05},0).wait(1).to({x:94,y:631},0).wait(1).to({x:86.75,y:657.7},0).wait(1).to({x:72.85,y:693.2},0).wait(1).to({x:33.5,y:762.25},0).to({_off:true},1).wait(78));

	// Layer_3
	this.instance_36 = new lib.Symbol4("synched",0);
	this.instance_36.setTransform(-63.9,164.45,1,1,0,0,0,0.3,34.2);
	this.instance_36._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(12).to({_off:false},0).wait(1).to({regX:145.4,regY:72,x:38.75,y:212.9},0).wait(1).to({x:8.5,y:223.9},0).wait(1).to({x:-12.85,y:235.2},0).wait(1).to({x:-27.4,y:246.65},0).wait(1).to({x:-36.65,y:258.25},0).wait(1).to({x:-41.55,y:270},0).wait(1).to({x:-42.85,y:281.85},0).wait(1).to({x:-41.15,y:293.8},0).wait(1).to({x:-36.95,y:305.85},0).wait(1).to({x:-30.55,y:318},0).wait(1).to({x:-22.35,y:330.2},0).wait(1).to({x:-12.6,y:342.45},0).wait(1).to({x:-1.5,y:354.75},0).wait(1).to({x:10.75,y:367.15},0).wait(1).to({x:23.95,y:379.55},0).wait(1).to({x:38,y:392},0).wait(1).to({x:52.7,y:404.55},0).wait(1).to({x:67.9,y:417.1},0).wait(1).to({x:83.55,y:429.7},0).wait(1).to({x:99.5,y:442.3},0).wait(1).to({x:115.6,y:455},0).wait(1).to({x:131.8,y:467.7},0).wait(1).to({x:147.9,y:480.45},0).wait(1).to({x:163.95,y:493.2},0).wait(1).to({x:179.75,y:506},0).wait(1).to({x:195.25,y:518.85},0).wait(1).to({x:210.25,y:531.7},0).wait(1).to({x:224.7,y:544.65},0).wait(1).to({x:238.45,y:557.55},0).wait(1).to({x:251.35,y:570.55},0).wait(1).to({x:263.35,y:583.55},0).wait(1).to({x:274.2,y:596.55},0).wait(1).to({x:283.75,y:609.6},0).wait(1).to({x:291.8,y:622.7},0).wait(1).to({x:298.15,y:635.85},0).wait(1).to({x:302.6,y:649},0).wait(1).to({x:304.75,y:662.25},0).wait(1).to({x:304.3,y:675.5},0).wait(1).to({x:300.8,y:688.75},0).wait(1).to({x:293.75,y:702.1},0).wait(1).to({x:282.5,y:715.5},0).wait(1).to({x:266.1,y:728.95},0).wait(1).to({x:243.5,y:742.5},0).wait(1).to({x:213.05,y:756.1},0).wait(1).to({x:172.35,y:769.8},0).wait(1).to({x:117.65,y:783.65},0).to({_off:true},1).wait(91));

	// Layer_2
	this.instance_37 = new lib.Symbol2("synched",0);
	this.instance_37.setTransform(48.45,240.1,1,1,0,0,0,0.4,49.4);
	this.instance_37._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(13).to({_off:false},0).wait(1).to({regX:4.3,regY:3.7,x:9.5,y:205},0).wait(1).to({x:-21.5,y:215.95},0).wait(1).to({x:-44.1,y:227.15},0).wait(1).to({x:-60.15,y:238.45},0).wait(1).to({x:-71,y:249.95},0).wait(1).to({x:-77.6,y:261.6},0).wait(1).to({x:-80.75,y:273.3},0).wait(1).to({x:-80.95,y:285.15},0).wait(1).to({x:-78.65,y:297.05},0).wait(1).to({x:-74.25,y:309.05},0).wait(1).to({x:-67.95,y:321.1},0).wait(1).to({x:-60.1,y:333.25},0).wait(1).to({x:-50.85,y:345.5},0).wait(1).to({x:-40.4,y:357.75},0).wait(1).to({x:-28.9,y:370.1},0).wait(1).to({x:-16.55,y:382.5},0).wait(1).to({x:-3.4,y:394.95},0).wait(1).to({x:10.3,y:407.5},0).wait(1).to({x:24.55,y:420.05},0).wait(1).to({x:39.25,y:432.7},0).wait(1).to({x:54.3,y:445.4},0).wait(1).to({x:69.5,y:458.15},0).wait(1).to({x:84.9,y:470.95},0).wait(1).to({x:100.3,y:483.85},0).wait(1).to({x:115.65,y:496.75},0).wait(1).to({x:130.85,y:509.75},0).wait(1).to({x:145.85,y:522.8},0).wait(1).to({x:160.5,y:535.9},0).wait(1).to({x:174.7,y:549.1},0).wait(1).to({x:188.35,y:562.35},0).wait(1).to({x:201.35,y:575.7},0).wait(1).to({x:213.55,y:589.1},0).wait(1).to({x:224.8,y:602.6},0).wait(1).to({x:235,y:616.15},0).wait(1).to({x:243.9,y:629.85},0).wait(1).to({x:251.35,y:643.6},0).wait(1).to({x:257.05,y:657.5},0).wait(1).to({x:260.75,y:671.5},0).wait(1).to({x:262.15,y:685.65},0).wait(1).to({x:260.75,y:700},0).wait(1).to({x:256.05,y:714.45},0).wait(1).to({x:247.35,y:729.15},0).wait(1).to({x:233.75,y:744.1},0).wait(1).to({x:213.95,y:759.35},0).wait(1).to({x:186.05,y:775},0).wait(1).to({x:147,y:791.2},0).to({_off:true},1).wait(90));

	// Layer_1
	this.instance_38 = new lib.Symbol1("synched",0);
	this.instance_38.setTransform(495.9,55.5,1,1,0,0,0,189.3,-123.2);
	this.instance_38._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(4).to({_off:false},0).wait(1).to({regX:7.1,regY:7.1,x:304.05,y:231.9},0).wait(1).to({x:295.25,y:267.5},0).wait(1).to({x:287.1,y:295.45},0).wait(1).to({x:279.4,y:317.55},0).wait(1).to({x:272.15,y:335},0).wait(1).to({x:265.2,y:348.8},0).wait(1).to({x:258.65,y:359.5},0).wait(1).to({x:252.35,y:367.65},0).wait(1).to({x:246.3,y:373.65},0).wait(1).to({x:240.5,y:377.85},0).wait(1).to({x:234.95,y:380.45},0).wait(1).to({x:229.6,y:381.8},0).wait(1).to({x:224.45,y:382},0).wait(1).to({x:219.5,y:381.25},0).wait(1).to({x:214.75,y:379.75},0).wait(1).to({x:210.25,y:377.6},0).wait(1).to({x:205.85,y:374.9},0).wait(1).to({x:201.7,y:371.8},0).wait(1).to({x:197.7,y:368.35},0).wait(1).to({x:193.9,y:364.75},0).wait(1).to({x:190.3,y:361.05},0).wait(1).to({x:186.85,y:357.35},0).wait(1).to({x:183.65,y:353.75},0).wait(1).to({x:180.6,y:350.3},0).wait(1).to({x:177.75,y:347.15},0).wait(1).to({x:175.15,y:344.4},0).wait(1).to({x:172.7,y:342.1},0).wait(1).to({x:170.55,y:340.35},0).wait(1).to({x:168.6,y:339.35},0).wait(1).to({x:166.85,y:339.15},0).wait(1).to({x:165.4,y:339.9},0).wait(1).to({x:164.25,y:341.7},0).wait(1).to({x:163.35,y:344.75},0).wait(1).to({x:162.75,y:349.25},0).wait(1).to({x:162.5,y:355.4},0).wait(1).to({x:162.65,y:363.4},0).wait(1).to({x:163.2,y:373.5},0).wait(1).to({x:164.15,y:386.1},0).wait(1).to({x:165.65,y:401.6},0).wait(1).to({x:167.7,y:420.4},0).wait(1).to({x:170.35,y:443.2},0).wait(1).to({x:173.85,y:470.8},0).wait(1).to({x:178.2,y:504.2},0).wait(1).to({x:183.7,y:545},0).wait(1).to({x:190.6,y:595.4},0).wait(1).to({x:199.45,y:658.9},0).to({_off:true},1).wait(99));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.7,0,1045.2,837.7);


(lib.kortele_v_v = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// kortele_v
	this.instance = new lib.kortele_v("synched",0);
	this.instance.setTransform(760.45,290.05,1,1,0,0,0,711.2,295.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:883.3,regY:280.9,rotation:-0.1233,x:933.05,y:272.35},0).wait(1).to({rotation:-0.2465,x:933.3,y:269.6},0).wait(1).to({rotation:-0.3698,x:933.25,y:266.95},0).wait(1).to({rotation:-0.4931,x:932.95,y:264.35},0).wait(1).to({rotation:-0.6164,x:932.5,y:261.9},0).wait(1).to({rotation:-0.7396,x:931.75,y:259.55},0).wait(1).to({rotation:-0.8629,x:930.95,y:257.35},0).wait(1).to({rotation:-0.9862,x:929.85,y:255.3},0).wait(1).to({rotation:-1.1094,x:928.65,y:253.4},0).wait(1).to({rotation:-1.2327,x:927.35,y:251.65},0).wait(1).to({rotation:-1.356,x:925.9,y:250.05},0).wait(1).to({rotation:-1.4792,x:924.35,y:248.7},0).wait(1).to({rotation:-1.6025,x:922.7,y:247.55},0).wait(1).to({rotation:-1.7258,x:921,y:246.55},0).wait(1).to({rotation:-1.8491,x:919.25,y:245.8},0).wait(1).to({rotation:-1.9723,x:917.4,y:245.3},0).wait(1).to({rotation:-2.0956,x:915.55,y:245.05},0).wait(1).to({rotation:-2.2189,x:913.7,y:245.1},0).wait(1).to({rotation:-2.3421,x:911.9,y:245.35},0).wait(1).to({rotation:-2.4654,x:910.1,y:246},0).wait(1).to({rotation:-2.5887,x:908.25,y:246.95},0).wait(1).to({rotation:-2.712,x:906.5,y:248.3},0).wait(1).to({rotation:-2.8352,x:904.75,y:250},0).wait(1).to({rotation:-2.9585,x:903.15,y:252.1},0).wait(1).to({rotation:-2.8402,x:902,y:255},0).wait(1).to({rotation:-2.7218,x:901.3,y:257.8},0).wait(1).to({rotation:-2.6035,x:901,y:260.45},0).wait(1).to({rotation:-2.4851,x:901.05,y:262.95},0).wait(1).to({rotation:-2.3668,x:901.45,y:265.35},0).wait(1).to({rotation:-2.2485,x:902.05,y:267.65},0).wait(1).to({rotation:-2.1301,x:903.05,y:269.75},0).wait(1).to({rotation:-2.0118,x:904.2,y:271.7},0).wait(1).to({rotation:-1.8934,x:905.55,y:273.5},0).wait(1).to({rotation:-1.7751,x:907.05,y:275.15},0).wait(1).to({rotation:-1.6568,x:908.7,y:276.65},0).wait(1).to({rotation:-1.5384,x:910.55,y:278},0).wait(1).to({rotation:-1.4201,x:912.4,y:279.1},0).wait(1).to({rotation:-1.3017,x:914.35,y:280.1},0).wait(1).to({rotation:-1.1834,x:916.35,y:280.85},0).wait(1).to({rotation:-1.0651,x:918.35,y:281.4},0).wait(1).to({rotation:-0.9467,x:920.4,y:281.7},0).wait(1).to({rotation:-0.8284,x:922.3,y:281.8},0).wait(1).to({rotation:-0.71,x:924.2,y:281.65},0).wait(1).to({rotation:-0.5917,x:926,y:281.35},0).wait(1).to({rotation:-0.4734,x:927.6,y:280.65},0).wait(1).to({rotation:-0.355,x:929.15,y:279.75},0).wait(1).to({rotation:-0.2367,x:930.55,y:278.55},0).wait(1).to({rotation:-0.1183,x:931.7,y:277.05},0).wait(1).to({rotation:0,x:932.55,y:275.15},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(620,40.9,587.2,439);


(lib.kortele_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// pagaliukas
	this.instance = new lib.pagaliukas_1("synched",0);
	this.instance.setTransform(434.25,65.85,1,1,14.9385,0,0,24.6,25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(7).to({startPosition:0},0).wait(1).to({regX:24.5,rotation:14.9189,x:434.05,y:65.75},0).wait(1).to({rotation:14.855,x:434,y:65.6},0).wait(1).to({rotation:14.7381,x:433.7,y:65.3},0).wait(1).to({rotation:14.5571,x:433.25,y:64.8},0).wait(1).to({rotation:14.2988,x:432.7,y:64.15},0).wait(1).to({rotation:13.9483,x:431.85,y:63.2},0).wait(1).to({rotation:13.4946,x:430.8,y:62.05},0).wait(1).to({rotation:12.941,x:429.6,y:60.65},0).wait(1).to({rotation:12.323,x:428.15,y:59.05},0).wait(1).to({rotation:11.7092,x:426.75,y:57.45},0).wait(1).to({rotation:11.1688,x:425.5,y:56.1},0).wait(1).to({rotation:10.7368,x:424.5,y:54.9},0).wait(1).to({rotation:10.4152,x:423.8,y:54.15},0).wait(1).to({rotation:10.1906,x:423.25,y:53.55},0).wait(1).to({rotation:10.0467,x:422.9,y:53.1},0).wait(1).to({rotation:9.9687,x:422.7,y:52.95},0).wait(1).to({regX:24.6,regY:25.1,rotation:9.945,x:422.75,y:52.9},0).wait(1).to({regX:24.5,regY:25,rotation:9.9606,x:422.7,y:52.8},0).wait(1).to({rotation:10.011,x:422.8,y:52.9},0).wait(1).to({rotation:10.1021,x:422.95,y:53.2},0).wait(1).to({rotation:10.2415,x:423.3,y:53.55},0).wait(1).to({rotation:10.4382,x:423.75,y:54.1},0).wait(1).to({rotation:10.7024,x:424.35,y:54.7},0).wait(1).to({rotation:11.0443,x:425.15,y:55.65},0).wait(1).to({rotation:11.4701,x:426.15,y:56.7},0).wait(1).to({rotation:11.9739,x:427.3,y:58.05},0).wait(1).to({rotation:12.5274,x:428.6,y:59.45},0).wait(1).to({rotation:13.0808,x:429.85,y:60.9},0).wait(1).to({rotation:13.5823,x:431,y:62.2},0).wait(1).to({rotation:14.0008,x:431.95,y:63.3},0).wait(1).to({rotation:14.329,x:432.75,y:64.1},0).wait(1).to({rotation:14.5737,x:433.25,y:64.75},0).wait(1).to({rotation:14.7463,x:433.7,y:65.25},0).wait(1).to({rotation:14.8583,x:434,y:65.5},0).wait(1).to({rotation:14.9196,x:434.05,y:65.6},0).wait(1).to({regX:24.6,rotation:14.9385,x:434.25,y:65.85},0).wait(20).to({rotation:14.9387},0).wait(1).to({regX:24.5,rotation:14.8946,x:434.1,y:65.75},0).wait(1).to({rotation:14.7511,x:433.85,y:65.7},0).wait(1).to({rotation:14.4886,x:433.4,y:65.45},0).wait(1).to({rotation:14.0822,x:432.7,y:65.1},0).wait(1).to({rotation:13.5019,x:431.75,y:64.65},0).wait(1).to({rotation:12.7149,x:430.5,y:64.1},0).wait(1).to({rotation:11.6957,x:428.85,y:63.3},0).wait(1).to({rotation:10.4524,x:426.8,y:62.35},0).wait(1).to({rotation:9.0644,x:424.5,y:61.25},0).wait(1).to({rotation:7.6859,x:422.25,y:60.15},0).wait(1).to({rotation:6.4722,x:420.3,y:59.2},0).wait(1).to({rotation:5.502,x:418.65,y:58.45},0).wait(1).to({rotation:4.7797,x:417.45,y:57.9},0).wait(1).to({rotation:4.2752,x:416.7,y:57.55},0).wait(1).to({rotation:3.9519,x:416.15,y:57.25},0).wait(1).to({rotation:3.777,x:415.85,y:57.1},0).wait(1).to({regX:24.7,regY:25.1,rotation:3.7236},0).wait(1).to({regX:24.5,regY:25,rotation:3.7587,x:415.7,y:57},0).wait(1).to({rotation:3.8718,x:415.9,y:57.1},0).wait(1).to({rotation:4.0766,x:416.2,y:57.25},0).wait(1).to({rotation:4.3896,x:416.8,y:57.5},0).wait(1).to({rotation:4.8313,x:417.45,y:57.8},0).wait(1).to({rotation:5.4246,x:418.45,y:58.3},0).wait(1).to({rotation:6.1926,x:419.7,y:58.9},0).wait(1).to({rotation:7.149,x:421.3,y:59.6},0).wait(1).to({rotation:8.2804,x:423.15,y:60.55},0).wait(1).to({rotation:9.5236,x:425.15,y:61.45},0).wait(1).to({rotation:10.7664,x:427.25,y:62.45},0).wait(1).to({rotation:11.8927,x:429.05,y:63.3},0).wait(1).to({rotation:12.8326,x:430.65,y:64},0).wait(1).to({rotation:13.5699,x:431.85,y:64.6},0).wait(1).to({rotation:14.1195,x:432.7,y:65.05},0).wait(1).to({rotation:14.5071,x:433.35,y:65.35},0).wait(1).to({rotation:14.7586,x:433.8,y:65.5},0).wait(1).to({rotation:14.8963,x:434,y:65.65},0).wait(1).to({regX:24.6,rotation:14.9387,x:434.25,y:65.85},0).wait(1));

	// z5
	this.instance_1 = new lib.z5("synched",0);
	this.instance_1.setTransform(477.35,101.65,1,1,0,0,0,17,16);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(5).to({startPosition:0},0).wait(1).to({x:477.25,y:101.6},0).wait(1).to({x:477,y:101.5},0).wait(1).to({x:476.6,y:101.35},0).wait(1).to({x:475.95,y:101.1},0).wait(1).to({x:475.05,y:100.7},0).wait(1).to({x:473.75,y:100.2},0).wait(1).to({x:472.15,y:99.55},0).wait(1).to({x:470.15,y:98.75},0).wait(1).to({x:467.9,y:97.9},0).wait(1).to({x:465.7,y:97},0).wait(1).to({x:463.75,y:96.25},0).wait(1).to({x:462.2,y:95.6},0).wait(1).to({x:461.05,y:95.15},0).wait(1).to({x:460.25,y:94.85},0).wait(1).to({x:459.75,y:94.6},0).wait(1).to({x:459.45,y:94.5},0).wait(1).to({x:459.4},0).wait(1).to({x:459.45},0).wait(1).to({x:459.6,y:94.55},0).wait(1).to({x:459.95,y:94.7},0).wait(1).to({x:460.45,y:94.9},0).wait(1).to({x:461.15,y:95.2},0).wait(1).to({x:462.1,y:95.55},0).wait(1).to({x:463.35,y:96.05},0).wait(1).to({x:464.85,y:96.65},0).wait(1).to({x:466.65,y:97.4},0).wait(1).to({x:468.65,y:98.15},0).wait(1).to({x:470.65,y:98.95},0).wait(1).to({x:472.45,y:99.7},0).wait(1).to({x:473.95,y:100.3},0).wait(1).to({x:475.15,y:100.75},0).wait(1).to({x:476,y:101.1},0).wait(1).to({x:476.65,y:101.35},0).wait(1).to({x:477.05,y:101.5},0).wait(1).to({x:477.25,y:101.6},0).wait(1).to({x:477.35,y:101.65},0).wait(11).to({startPosition:0},0).wait(1).to({rotation:0.0423,x:477.3,y:101.55},0).wait(1).to({rotation:0.1798,x:477.15,y:101.45},0).wait(1).to({rotation:0.4314,x:476.95,y:101.2},0).wait(1).to({rotation:0.8209,x:476.55,y:100.75},0).wait(1).to({rotation:1.3771,x:476.1,y:100.15},0).wait(1).to({rotation:2.1314,x:475.4,y:99.4},0).wait(1).to({rotation:3.1082,x:474.55,y:98.3},0).wait(1).to({rotation:4.2999,x:473.45,y:97},0).wait(1).to({rotation:5.6303,x:472.3,y:95.6},0).wait(1).to({rotation:6.9514,x:471.05,y:94.25},0).wait(1).to({rotation:8.1147,x:470.1,y:93},0).wait(1).to({rotation:9.0446,x:469.25,y:91.95},0).wait(1).to({rotation:9.7369,x:468.6,y:91.2},0).wait(1).to({rotation:10.2204,x:468.15,y:90.7},0).wait(1).to({rotation:10.5302,x:467.9,y:90.4},0).wait(1).to({rotation:10.6979,x:467.75,y:90.2},0).wait(1).to({regX:17.1,rotation:10.7491},0).wait(1).to({regX:17,rotation:10.7154,x:467.7,y:90.15},0).wait(1).to({rotation:10.607,x:467.75,y:90.35},0).wait(1).to({rotation:10.4108,x:467.9,y:90.5},0).wait(1).to({rotation:10.1107,x:468.25,y:90.85},0).wait(1).to({rotation:9.6874,x:468.6,y:91.25},0).wait(1).to({rotation:9.1187,x:469.1,y:91.9},0).wait(1).to({rotation:8.3827,x:469.75,y:92.75},0).wait(1).to({rotation:7.466,x:470.55,y:93.65},0).wait(1).to({rotation:6.3816,x:471.55,y:94.85},0).wait(1).to({rotation:5.1901,x:472.65,y:96.1},0).wait(1).to({rotation:3.9989,x:473.7,y:97.35},0).wait(1).to({rotation:2.9195,x:474.7,y:98.5},0).wait(1).to({rotation:2.0186,x:475.5,y:99.5},0).wait(1).to({rotation:1.312,x:476.1,y:100.25},0).wait(1).to({rotation:0.7852,x:476.6,y:100.8},0).wait(1).to({rotation:0.4137,x:476.9,y:101.15},0).wait(1).to({rotation:0.1727,x:477.1,y:101.45},0).wait(1).to({rotation:0.0407,x:477.25,y:101.55},0).wait(1).to({rotation:0,x:477.35,y:101.65},0).wait(12));

	// z4
	this.instance_2 = new lib.z4("synched",0);
	this.instance_2.setTransform(311.7,224.55,1,1,0,0,0,24,27);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(3).to({startPosition:0},0).wait(1).to({rotation:0.0058,y:224.5},0).wait(1).to({rotation:0.0243,x:311.75,y:224.4},0).wait(1).to({rotation:0.0575,y:224.2},0).wait(1).to({rotation:0.1079,x:311.9,y:223.9},0).wait(1).to({rotation:0.1781,x:312,y:223.5},0).wait(1).to({rotation:0.2717,x:312.2,y:223},0).wait(1).to({rotation:0.392,x:312.45,y:222.3},0).wait(1).to({rotation:0.5424,x:312.75,y:221.5},0).wait(1).to({rotation:0.7241,x:313.1,y:220.45},0).wait(1).to({rotation:0.934,x:313.5,y:219.3},0).wait(1).to({rotation:1.1619,x:313.95,y:218},0).wait(1).to({rotation:1.3907,x:314.4,y:216.75},0).wait(1).to({rotation:1.6024,x:314.85,y:215.5},0).wait(1).to({rotation:1.785,x:315.2,y:214.5},0).wait(1).to({rotation:1.9341,x:315.5,y:213.65},0).wait(1).to({rotation:2.0505,x:315.75,y:213},0).wait(1).to({rotation:2.1378,x:315.9,y:212.5},0).wait(1).to({rotation:2.2,x:316,y:212.15},0).wait(1).to({rotation:2.2407,x:316.1,y:211.95},0).wait(1).to({rotation:2.2632,x:316.15,y:211.8},0).wait(1).to({regX:24.1,regY:27.1,rotation:2.2702,x:316.25},0).wait(1).to({regX:24,regY:27,rotation:2.2649,x:316.1,y:211.7},0).wait(1).to({rotation:2.2482,x:316.05,y:211.8},0).wait(1).to({rotation:2.2181,x:316,y:212},0).wait(1).to({rotation:2.1729,x:315.95,y:212.2},0).wait(1).to({rotation:2.11,x:315.8,y:212.6},0).wait(1).to({rotation:2.0266,x:315.65,y:213.05},0).wait(1).to({rotation:1.9196,x:315.4,y:213.65},0).wait(1).to({rotation:1.7861,x:315.15,y:214.4},0).wait(1).to({rotation:1.6242,x:314.85,y:215.3},0).wait(1).to({rotation:1.4346,x:314.45,y:216.35},0).wait(1).to({rotation:1.2235,x:314,y:217.55},0).wait(1).to({rotation:1.0033,x:313.6,y:218.75},0).wait(1).to({rotation:0.79,x:313.2,y:220},0).wait(1).to({rotation:0.5976,x:312.8,y:221.05},0).wait(1).to({rotation:0.4341,x:312.5,y:222},0).wait(1).to({rotation:0.3013,x:312.2,y:222.75},0).wait(1).to({rotation:0.1974,x:312,y:223.35},0).wait(1).to({rotation:0.1193,x:311.85,y:223.75},0).wait(1).to({rotation:0.0635,x:311.75,y:224.1},0).wait(1).to({rotation:0.0268,x:311.7,y:224.25},0).wait(1).to({rotation:0.0064,x:311.65,y:224.4},0).wait(1).to({rotation:0,x:311.7,y:224.55},0).wait(8).to({startPosition:0},0).wait(1).to({rotation:-0.019,x:311.65,y:224.5},0).wait(1).to({rotation:-0.0798,y:224.4},0).wait(1).to({rotation:-0.1889,x:311.6,y:224.25},0).wait(1).to({rotation:-0.3542,x:311.45,y:224.1},0).wait(1).to({rotation:-0.5849,x:311.35,y:223.8},0).wait(1).to({rotation:-0.8921,x:311.15,y:223.45},0).wait(1).to({rotation:-1.2873,x:310.95,y:222.9},0).wait(1).to({rotation:-1.7811,x:310.7,y:222.3},0).wait(1).to({rotation:-2.3778,x:310.35,y:221.6},0).wait(1).to({rotation:-3.0672,x:309.95,y:220.65},0).wait(1).to({rotation:-3.8154,x:309.55,y:219.8},0).wait(1).to({rotation:-4.5666,x:309.1,y:218.85},0).wait(1).to({rotation:-5.262,x:308.75,y:218},0).wait(1).to({rotation:-5.8617,x:308.35,y:217.2},0).wait(1).to({rotation:-6.3511,x:308.1,y:216.65},0).wait(1).to({rotation:-6.7335,x:307.9,y:216.15},0).wait(1).to({rotation:-7.0202,x:307.7,y:215.75},0).wait(1).to({rotation:-7.2243,x:307.6,y:215.55},0).wait(1).to({rotation:-7.358,x:307.55,y:215.4},0).wait(1).to({rotation:-7.4319,x:307.5,y:215.25},0).wait(1).to({regY:27.1,rotation:-7.4549,y:215.3},0).wait(1).to({regY:27,rotation:-7.4376,y:215.2},0).wait(1).to({rotation:-7.3825,y:215.3},0).wait(1).to({rotation:-7.284,x:307.55,y:215.4},0).wait(1).to({rotation:-7.1353,x:307.65,y:215.55},0).wait(1).to({rotation:-6.9287,x:307.75,y:215.85},0).wait(1).to({rotation:-6.6548,x:307.95,y:216.15},0).wait(1).to({rotation:-6.3036,x:308.1,y:216.6},0).wait(1).to({rotation:-5.8652,x:308.35,y:217.15},0).wait(1).to({rotation:-5.3334,x:308.65,y:217.8},0).wait(1).to({rotation:-4.711,x:309,y:218.6},0).wait(1).to({rotation:-4.0179,x:309.45,y:219.45},0).wait(1).to({rotation:-3.2947,x:309.8,y:220.35},0).wait(1).to({rotation:-2.5942,x:310.2,y:221.2},0).wait(1).to({rotation:-1.9625,x:310.55,y:222.05},0).wait(1).to({rotation:-1.4254,x:310.85,y:222.7},0).wait(1).to({rotation:-0.9893,x:311.1,y:223.25},0).wait(1).to({rotation:-0.6483,x:311.3,y:223.7},0).wait(1).to({rotation:-0.3918,x:311.45,y:224},0).wait(1).to({rotation:-0.2085,x:311.55,y:224.2},0).wait(1).to({rotation:-0.0879,x:311.65,y:224.35},0).wait(1).to({rotation:-0.0209,y:224.45},0).wait(1).to({rotation:0,x:311.7,y:224.55},0).wait(3));

	// z3
	this.instance_3 = new lib.z3("synched",0);
	this.instance_3.setTransform(261.1,289.4,1,1,0,0,0,23,17);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(14).to({startPosition:0},0).wait(1).to({rotation:0.0314,x:261,y:289.35},0).wait(1).to({rotation:0.1336,x:260.7,y:289.3},0).wait(1).to({rotation:0.3206,x:260.2,y:289.25},0).wait(1).to({rotation:0.6101,x:259.45,y:289.1},0).wait(1).to({rotation:1.0235,x:258.35,y:288.95},0).wait(1).to({rotation:1.5841,x:256.9,y:288.75},0).wait(1).to({rotation:2.31,x:254.95,y:288.45},0).wait(1).to({rotation:3.1956,x:252.6,y:288},0).wait(1).to({rotation:4.1844,x:250,y:287.65},0).wait(1).to({rotation:5.1663,x:247.35,y:287.2},0).wait(1).to({rotation:6.0308,x:245.05,y:286.8},0).wait(1).to({rotation:6.7219,x:243.25,y:286.55},0).wait(1).to({rotation:7.2364,x:241.85,y:286.3},0).wait(1).to({rotation:7.5957,x:240.95,y:286.2},0).wait(1).to({rotation:7.826,x:240.35,y:286.1},0).wait(1).to({rotation:7.9506,x:240,y:286.05},0).wait(1).to({regX:23.1,rotation:7.9887},0).wait(1).to({regX:23,rotation:7.953,x:239.95},0).wait(1).to({rotation:7.8366,x:240.3,y:286.1},0).wait(1).to({rotation:7.6221,x:240.8,y:286.15},0).wait(1).to({rotation:7.2877,x:241.7,y:286.25},0).wait(1).to({rotation:6.8069,x:243,y:286.55},0).wait(1).to({rotation:6.1522,x:244.7,y:286.75},0).wait(1).to({rotation:5.3089,x:246.95,y:287.2},0).wait(1).to({rotation:4.3056,x:249.6,y:287.6},0).wait(1).to({rotation:3.2432,x:252.4,y:288},0).wait(1).to({rotation:2.2634,x:255.05,y:288.45},0).wait(1).to({rotation:1.4632,x:257.15,y:288.8},0).wait(1).to({rotation:0.8653,x:258.75,y:289},0).wait(1).to({rotation:0.4497,x:259.8,y:289.2},0).wait(1).to({rotation:0.1852,x:260.55,y:289.25},0).wait(1).to({rotation:0.0431,x:260.9,y:289.35},0).wait(1).to({rotation:0,x:261.1,y:289.4},0).wait(13).to({startPosition:0},0).wait(1).to({rotation:-0.0088,x:261,y:289.35},0).wait(1).to({rotation:-0.0373,x:260.8,y:289.25},0).wait(1).to({rotation:-0.0895,x:260.5,y:288.95},0).wait(1).to({rotation:-0.1704,x:259.95,y:288.65},0).wait(1).to({rotation:-0.2858,x:259.2,y:288.15},0).wait(1).to({rotation:-0.4423,x:258.15,y:287.45},0).wait(1).to({rotation:-0.6451,x:256.8,y:286.6},0).wait(1).to({rotation:-0.8924,x:255.1,y:285.5},0).wait(1).to({rotation:-1.1685,x:253.3,y:284.35},0).wait(1).to({rotation:-1.4427,x:251.5,y:283.1},0).wait(1).to({rotation:-1.6841,x:249.85,y:282.05},0).wait(1).to({rotation:-1.8771,x:248.6,y:281.25},0).wait(1).to({rotation:-2.0208,x:247.65,y:280.65},0).wait(1).to({rotation:-2.1211,x:247,y:280.2},0).wait(1).to({rotation:-2.1854,x:246.55,y:279.9},0).wait(1).to({rotation:-2.2202,x:246.3,y:279.75},0).wait(1).to({regX:23.1,rotation:-2.2308,x:246.25},0).wait(1).to({regX:23,rotation:-2.2209,x:246.2},0).wait(1).to({rotation:-2.1884,x:246.4,y:279.9},0).wait(1).to({rotation:-2.1285,x:246.85,y:280.2},0).wait(1).to({rotation:-2.0351,x:247.45,y:280.6},0).wait(1).to({rotation:-1.9008,x:248.3,y:281.15},0).wait(1).to({rotation:-1.718,x:249.55,y:281.95},0).wait(1).to({rotation:-1.4825,x:251.1,y:282.95},0).wait(1).to({rotation:-1.2023,x:252.95,y:284.15},0).wait(1).to({rotation:-0.9057,x:254.95,y:285.45},0).wait(1).to({rotation:-0.632,x:256.8,y:286.65},0).wait(1).to({rotation:-0.4086,x:258.25,y:287.6},0).wait(1).to({rotation:-0.2416,x:259.35,y:288.35},0).wait(1).to({rotation:-0.1256,x:260.15,y:288.85},0).wait(1).to({rotation:-0.0517,x:260.6,y:289.15},0).wait(1).to({rotation:-0.012,x:260.9,y:289.35},0).wait(1).to({rotation:0,x:261.1,y:289.4},0).wait(7));

	// z2
	this.instance_4 = new lib.z2("synched",0);
	this.instance_4.setTransform(151.8,77.6,1,1,0,0,0,17.5,14.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({rotation:0.0774,x:151.85,y:77.55},0).wait(1).to({rotation:0.3268,x:152,y:77.5},0).wait(1).to({rotation:0.778,x:152.35,y:77.4},0).wait(1).to({rotation:1.4682,x:152.85,y:77.2},0).wait(1).to({rotation:2.4417,x:153.55,y:76.95},0).wait(1).to({rotation:3.7495,x:154.45,y:76.6},0).wait(1).to({rotation:5.4422,x:155.6,y:76.15},0).wait(1).to({rotation:7.5504,x:157.2,y:75.6},0).wait(1).to({rotation:10.0443,x:158.95,y:75},0).wait(1).to({rotation:12.7846,x:160.9,y:74.25},0).wait(1).to({rotation:15.5241,x:162.85,y:73.55},0).wait(1).to({rotation:18.0067,x:164.65,y:72.9},0).wait(1).to({rotation:20.0785,x:166.1,y:72.3},0).wait(1).to({rotation:21.7035,x:167.3,y:71.9},0).wait(1).to({rotation:22.915,x:168.15,y:71.6},0).wait(1).to({rotation:23.7694,x:168.75,y:71.35},0).wait(1).to({rotation:24.3237,x:169.2,y:71.2},0).wait(1).to({rotation:24.6273,x:169.35},0).wait(1).to({regX:17.6,rotation:24.7209,x:169.55,y:71.15},0).wait(1).to({regX:17.5,rotation:24.6635,x:169.35},0).wait(1).to({rotation:24.4807,x:169.25,y:71.2},0).wait(1).to({rotation:24.154,x:168.95,y:71.25},0).wait(1).to({rotation:23.6612,x:168.7,y:71.4},0).wait(1).to({rotation:22.976,x:168.15,y:71.6},0).wait(1).to({rotation:22.0678,x:167.5,y:71.8},0).wait(1).to({rotation:20.9031,x:166.7,y:72.1},0).wait(1).to({rotation:19.4495,x:165.6,y:72.5},0).wait(1).to({rotation:17.6859,x:164.35,y:72.9},0).wait(1).to({rotation:15.622,x:162.9,y:73.45},0).wait(1).to({rotation:13.3235,x:161.25,y:74.1},0).wait(1).to({rotation:10.9253,x:159.55,y:74.7},0).wait(1).to({rotation:8.6024,x:157.9,y:75.3},0).wait(1).to({rotation:6.5076,x:156.4,y:75.9},0).wait(1).to({rotation:4.7268,x:155.1,y:76.35},0).wait(1).to({rotation:3.2805,x:154.05,y:76.75},0).wait(1).to({rotation:2.1497,x:153.25,y:77},0).wait(1).to({rotation:1.2993,x:152.65,y:77.25},0).wait(1).to({rotation:0.6914,x:152.25,y:77.4},0).wait(1).to({rotation:0.2914,x:151.95,y:77.5},0).wait(1).to({rotation:0.0692,x:151.8,y:77.55},0).wait(1).to({rotation:0,y:77.6},0).wait(10).to({startPosition:0},0).wait(1).to({rotation:0.0774,y:77.55},0).wait(1).to({rotation:0.3268,x:151.9,y:77.6},0).wait(1).to({rotation:0.778,x:152.05,y:77.7},0).wait(1).to({rotation:1.4682,x:152.35,y:77.8},0).wait(1).to({rotation:2.4417,x:152.7,y:77.95},0).wait(1).to({rotation:3.7495,x:153.15,y:78.1},0).wait(1).to({rotation:5.4422,x:153.7,y:78.35},0).wait(1).to({rotation:7.5504,x:154.55,y:78.6},0).wait(1).to({rotation:10.0443,x:155.45,y:79},0).wait(1).to({rotation:12.7846,x:156.45,y:79.35},0).wait(1).to({rotation:15.5241,x:157.4,y:79.7},0).wait(1).to({rotation:18.0067,x:158.35,y:80.05},0).wait(1).to({rotation:20.0785,x:159.1,y:80.3},0).wait(1).to({rotation:21.7035,x:159.7,y:80.55},0).wait(1).to({rotation:22.915,x:160.1,y:80.7},0).wait(1).to({rotation:23.7694,x:160.45,y:80.85},0).wait(1).to({rotation:24.3237,x:160.7,y:80.9},0).wait(1).to({rotation:24.6273,x:160.75,y:81},0).wait(1).to({regX:17.6,rotation:24.7209,x:160.9},0).wait(1).to({regX:17.5,rotation:24.6635,x:160.75},0).wait(1).to({rotation:24.4807,x:160.7,y:80.95},0).wait(1).to({rotation:24.154,x:160.5,y:80.9},0).wait(1).to({rotation:23.6612,x:160.4,y:80.8},0).wait(1).to({rotation:22.976,x:160.1,y:80.75},0).wait(1).to({rotation:22.0678,x:159.75,y:80.6},0).wait(1).to({rotation:20.9031,x:159.4,y:80.45},0).wait(1).to({rotation:19.4495,x:158.8,y:80.25},0).wait(1).to({rotation:17.6859,x:158.15,y:79.95},0).wait(1).to({rotation:15.622,x:157.45,y:79.7},0).wait(1).to({rotation:13.3235,x:156.6,y:79.4},0).wait(1).to({rotation:10.9253,x:155.75,y:79.05},0).wait(1).to({rotation:8.6024,x:154.9,y:78.75},0).wait(1).to({rotation:6.5076,x:154.1,y:78.5},0).wait(1).to({rotation:4.7268,x:153.45,y:78.25},0).wait(1).to({rotation:3.2805,x:152.9,y:78.05},0).wait(1).to({rotation:2.1497,x:152.5,y:77.85},0).wait(1).to({rotation:1.2993,x:152.2,y:77.75},0).wait(1).to({rotation:0.6914,x:152,y:77.65},0).wait(1).to({rotation:0.2914,x:151.85},0).wait(1).to({rotation:0.0692,x:151.75,y:77.55},0).wait(1).to({rotation:0,x:151.8,y:77.6},0).wait(8));

	// z1
	this.instance_5 = new lib.z1("synched",0);
	this.instance_5.setTransform(86.95,169.4,1,1,0,0,0,30.5,19.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(3).to({startPosition:0},0).wait(1).to({rotation:-0.01,y:169.35},0).wait(1).to({rotation:-0.0417,x:87.1},0).wait(1).to({rotation:-0.0981,x:87.4,y:169.25},0).wait(1).to({rotation:-0.1829,x:87.8,y:169.1},0).wait(1).to({rotation:-0.3004,x:88.4,y:168.95},0).wait(1).to({rotation:-0.4555,x:89.15,y:168.7},0).wait(1).to({rotation:-0.6538,x:90.1,y:168.45},0).wait(1).to({rotation:-0.9007,x:91.35,y:168.05},0).wait(1).to({rotation:-1.2008,x:92.8,y:167.65},0).wait(1).to({rotation:-1.5548,x:94.55,y:167.1},0).wait(1).to({rotation:-1.9562,x:96.5,y:166.55},0).wait(1).to({rotation:-2.3877,x:98.6,y:165.95},0).wait(1).to({rotation:-2.8223,x:100.75,y:165.3},0).wait(1).to({rotation:-3.231,x:102.75,y:164.7},0).wait(1).to({rotation:-3.5924,x:104.5,y:164.15},0).wait(1).to({rotation:-3.8968,x:106,y:163.75},0).wait(1).to({rotation:-4.1434,x:107.2,y:163.35},0).wait(1).to({rotation:-4.3364,x:108.15,y:163.1},0).wait(1).to({rotation:-4.4821,x:108.85,y:162.85},0).wait(1).to({rotation:-4.5866,x:109.4,y:162.75},0).wait(1).to({rotation:-4.6557,x:109.75,y:162.6},0).wait(1).to({rotation:-4.6942,x:109.9},0).wait(1).to({regX:30.6,regY:19.6,rotation:-4.7062,x:110.05,y:162.65},0).wait(1).to({regX:30.5,regY:19.5,rotation:-4.6984,x:109.9,y:162.55},0).wait(1).to({rotation:-4.6739,x:109.8},0).wait(1).to({rotation:-4.6307,x:109.55,y:162.65},0).wait(1).to({rotation:-4.5662,x:109.25,y:162.7},0).wait(1).to({rotation:-4.4778,x:108.75,y:162.85},0).wait(1).to({rotation:-4.3623,x:108.25,y:163.05},0).wait(1).to({rotation:-4.2161,x:107.5,y:163.2},0).wait(1).to({rotation:-4.0353,x:106.6,y:163.45},0).wait(1).to({rotation:-3.816,x:105.6,y:163.75},0).wait(1).to({rotation:-3.5551,x:104.3,y:164.15},0).wait(1).to({rotation:-3.2518,x:102.8,y:164.6},0).wait(1).to({rotation:-2.9091,x:101.1,y:165.15},0).wait(1).to({rotation:-2.5365,x:99.25,y:165.65},0).wait(1).to({rotation:-2.15,x:97.45,y:166.2},0).wait(1).to({rotation:-1.7703,x:95.55,y:166.75},0).wait(1).to({rotation:-1.4162,x:93.85,y:167.3},0).wait(1).to({rotation:-1.101,x:92.25,y:167.7},0).wait(1).to({rotation:-0.8307,x:90.95,y:168.1},0).wait(1).to({rotation:-0.6059,x:89.85,y:168.45},0).wait(1).to({rotation:-0.4238,x:88.95,y:168.7},0).wait(1).to({rotation:-0.2804,x:88.25,y:168.9},0).wait(1).to({rotation:-0.1711,x:87.7,y:169.05},0).wait(1).to({rotation:-0.0919,x:87.35,y:169.2},0).wait(1).to({rotation:-0.0391,x:87.05,y:169.3},0).wait(1).to({rotation:-0.0094,x:86.9},0).wait(1).to({rotation:0,x:86.95,y:169.4},0).wait(3).to({startPosition:0},0).wait(1).to({rotation:-0.0147,x:87},0).wait(1).to({rotation:-0.0622,x:87.2,y:169.35},0).wait(1).to({rotation:-0.1481,x:87.6},0).wait(1).to({rotation:-0.2795,x:88.25},0).wait(1).to({rotation:-0.4648,x:89.1},0).wait(1).to({rotation:-0.7138,x:90.3,y:169.3},0).wait(1).to({rotation:-1.0361,x:91.8,y:169.35},0).wait(1).to({rotation:-1.4374,x:93.7},0).wait(1).to({rotation:-1.9122,x:95.95,y:169.3},0).wait(1).to({rotation:-2.4339,x:98.4,y:169.25},0).wait(1).to({rotation:-2.9554,x:100.8},0).wait(1).to({rotation:-3.428,x:103.05,y:169.2},0).wait(1).to({rotation:-3.8224,x:104.95,y:169.15},0).wait(1).to({rotation:-4.1318,x:106.35,y:169.2},0).wait(1).to({rotation:-4.3624,x:107.45},0).wait(1).to({rotation:-4.5251,x:108.25},0).wait(1).to({rotation:-4.6306,x:108.7},0).wait(1).to({rotation:-4.6884,x:109,y:169.15},0).wait(1).to({regX:30.6,regY:19.6,rotation:-4.7062,x:109.15,y:169.25},0).wait(1).to({regX:30.5,regY:19.5,rotation:-4.6962,x:109,y:169.1},0).wait(1).to({rotation:-4.6646,x:108.85},0).wait(1).to({rotation:-4.6081,x:108.55},0).wait(1).to({rotation:-4.5233,x:108.15,y:169.15},0).wait(1).to({rotation:-4.4058,x:107.6,y:169.1},0).wait(1).to({rotation:-4.2507,x:106.85,y:169.15},0).wait(1).to({rotation:-4.0525,x:105.95},0).wait(1).to({rotation:-3.8055,x:104.8},0).wait(1).to({rotation:-3.5054,x:103.4},0).wait(1).to({rotation:-3.1514,x:101.7},0).wait(1).to({rotation:-2.75,x:99.8,y:169.25},0).wait(1).to({rotation:-2.3185,x:97.75,y:169.2},0).wait(1).to({rotation:-1.8839,x:95.75,y:169.25},0).wait(1).to({rotation:-1.4752,x:93.85},0).wait(1).to({rotation:-1.1138,x:92.15},0).wait(1).to({rotation:-0.8094,x:90.7},0).wait(1).to({rotation:-0.5628,x:89.55,y:169.3},0).wait(1).to({rotation:-0.3698,x:88.65},0).wait(1).to({rotation:-0.2241,x:87.95,y:169.35},0).wait(1).to({rotation:-0.1196,x:87.45},0).wait(1).to({rotation:-0.0505,x:87.1,y:169.3},0).wait(1).to({rotation:-0.012,x:86.95,y:169.35},0).wait(1).to({rotation:0,y:169.4},0).wait(3));

	// kortele_v_v
	this.instance_6 = new lib.kortele_v_v("synched",0);
	this.instance_6.setTransform(-539.6,-52.1,1,1,0,0,0,72.7,23.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(100));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(7.7,-34.5,587.1999999999999,438.9);


(lib.ClipGroup_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Au0EDIAAoFIdpAAIAAIFg");
	mask.setTransform(94.9,25.9);

	// Layer_3
	this.instance = new lib.ClipGroup_2();
	this.instance.setTransform(94.9,25.9,1,1,0,0,0,94.9,25.9);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_1, new cjs.Rectangle(0,0,189.8,51.8), null);


(lib.Group_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_1();
	this.instance.setTransform(94.9,25.9,1,1,0,0,0,94.9,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_1, new cjs.Rectangle(0,0,189.9,51.9), null);


(lib.CTA = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("Ag3BZIAAixIBtAAIAAAkIhHAAIAAAjIA+AAIAAAjIg+AAIAAAjIBJAAIAAAkg");
	this.shape.setTransform(151.35,24.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgTBZIAAiNIg3AAIAAgkICVAAIAAAkIg4AAIAACNg");
	this.shape_1.setTransform(134.975,24.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgSBZIAAixIAlAAIAACxg");
	this.shape_2.setTransform(122.35,24.85);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAcBZIhEhCIAABCIgnAAIAAixIAnAAIAABDIA/hDIAxAAIhWBYIBeBZg");
	this.shape_3.setTransform(109.675,24.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgSBZIAAhMIhDhlIAsAAIApBDIArhDIArAAIhCBlIAABMg");
	this.shape_4.setTransform(90.375,24.85);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("Ag1BAQgZgaAAgmQAAgmAagaQAagaAnAAQAgAAAfAWIgTAdQgWgPgWAAQgXAAgOAQQgPAQAAAWQAAAXAQAQQAOAQAWAAQAQAAAMgHIAAgTIgfAAIAAgjIBFAAIAABJQgiAYggAAQgoAAgagbg");
	this.shape_5.setTransform(71.9,24.825);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgTBZIAAixIAmAAIAACxg");
	this.shape_6.setTransform(58.3,24.85);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgaBXQgOgFgSgNIAUgcQAUAOASAAQAVAAgBgQQABgLglgSQgngRAAggQAAgbASgNQAOgLAXAAQAOAAALAEQALAFATANIgUAcQgNgJgIgDQgHgCgHAAQgRAAAAAPQAAALAXAIQA1ATAAAoQAAA0g7AAQgPAAgLgEg");
	this.shape_7.setTransform(46.65,24.825);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AADBpQgHgGAAgKQABgFAEgJIAFgIIgbAAIAAiwIAnAAIAACwQgJALAAAEQAAAFADABQADACAGAAIAAAUQgKAAgIgFg");
	this.shape_8.setTransform(35.2,27.025);

	this.instance = new lib.Group();
	this.instance.setTransform(95,25.1,1,1,0,0,0,92,23);
	this.instance.compositeOperation = "multiply";

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#EA9103").s().p("As2DkQgnAAgdgcQgcgdAAgoIAAkGQAAgnAcgdQAdgcAnAAIZtAAQAnAAAcAcQAcAdAAAnIAAEGQAAAogcAdQgcAcgnAAg");
	this.shape_9.setTransform(94.85,24.875);

	this.instance_1 = new lib.Group_1();
	this.instance_1.setTransform(94.9,25.9,1,1,0,0,0,94.9,25.9);
	this.instance_1.alpha = 0.3281;
	this.instance_1.compositeOperation = "multiply";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.shape_9},{t:this.instance},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,189.9,51.9);


// stage content:
(lib.Mega_donavu_korteles_1200x300 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Snaiges_copy
	this.instance = new lib.Snaiges_2("synched",0);
	this.instance.setTransform(701.1,-350.75,1,1,0,0,0,48.9,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(150));

	// Snaiges
	this.instance_1 = new lib.Snaiges("synched",0);
	this.instance_1.setTransform(299.65,-240.5,1,1,0,0,0,48.9,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(150));

	// zv_randomine
	this.instance_2 = new lib.zv_random("synched",0);
	this.instance_2.setTransform(160.2,223.55,1,1,0,0,0,31,31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(11).to({startPosition:0},0).wait(1).to({rotation:-0.0249,y:223.5},0).wait(1).to({rotation:-0.1044,x:160.25,y:223.45},0).wait(1).to({rotation:-0.247,x:160.4,y:223.35},0).wait(1).to({rotation:-0.4631,x:160.6,y:223.2},0).wait(1).to({rotation:-0.7648,x:160.85,y:223},0).wait(1).to({rotation:-1.1663,x:161.3,y:222.7},0).wait(1).to({rotation:-1.6831,x:161.75,y:222.35},0).wait(1).to({rotation:-2.3287,x:162.35,y:221.85},0).wait(1).to({rotation:-3.1089,x:163.1,y:221.3},0).wait(1).to({rotation:-4.0102,x:163.9,y:220.65},0).wait(1).to({rotation:-4.9884,x:164.9,y:220},0).wait(1).to({rotation:-5.9707,x:165.8,y:219.3},0).wait(1).to({rotation:-6.8799,x:166.6,y:218.6},0).wait(1).to({rotation:-7.6639,x:167.35,y:218},0).wait(1).to({rotation:-8.3037,x:167.95,y:217.55},0).wait(1).to({rotation:-8.8037,x:168.4,y:217.25},0).wait(1).to({rotation:-9.1786,x:168.75,y:217},0).wait(1).to({rotation:-9.4454,x:169.05,y:216.75},0).wait(1).to({rotation:-9.6202,x:169.15,y:216.65},0).wait(1).to({rotation:-9.7169,x:169.25,y:216.6},0).wait(1).to({rotation:-9.7469,x:169.35},0).wait(1).to({rotation:-9.728,x:169.25},0).wait(1).to({rotation:-9.668,y:216.65},0).wait(1).to({rotation:-9.5614,x:169.15,y:216.7},0).wait(1).to({rotation:-9.4018,x:169,y:216.85},0).wait(1).to({rotation:-9.1815,x:168.8,y:217},0).wait(1).to({rotation:-8.8917,x:168.5,y:217.15},0).wait(1).to({rotation:-8.5226,x:168.15,y:217.45},0).wait(1).to({rotation:-8.0638,x:167.7,y:217.8},0).wait(1).to({rotation:-7.5063,x:167.2,y:218.2},0).wait(1).to({rotation:-6.8454,x:166.6,y:218.65},0).wait(1).to({rotation:-6.0869,x:165.85,y:219.15},0).wait(1).to({rotation:-5.2532,x:165.1,y:219.75},0).wait(1).to({rotation:-4.3862,x:164.25,y:220.4},0).wait(1).to({rotation:-3.5395,x:163.5,y:221},0).wait(1).to({rotation:-2.7615,x:162.75,y:221.55},0).wait(1).to({rotation:-2.083,x:162.15,y:222.05},0).wait(1).to({rotation:-1.5153,x:161.6,y:222.45},0).wait(1).to({rotation:-1.0558,x:161.2,y:222.8},0).wait(1).to({rotation:-0.6953,x:160.85,y:223},0).wait(1).to({rotation:-0.4225,x:160.6,y:223.2},0).wait(1).to({rotation:-0.226,x:160.35,y:223.4},0).wait(1).to({rotation:-0.0957,x:160.25,y:223.45},0).wait(1).to({rotation:-0.0228,x:160.2,y:223.5},0).wait(1).to({rotation:0,y:223.55},0).wait(39).to({startPosition:0},0).wait(1).to({rotation:-0.0249,x:160.15,y:223.5},0).wait(1).to({rotation:-0.1044,x:160.1,y:223.4},0).wait(1).to({rotation:-0.247,x:160,y:223.15},0).wait(1).to({rotation:-0.4631,x:159.8,y:222.9},0).wait(1).to({rotation:-0.7648,x:159.5,y:222.5},0).wait(1).to({rotation:-1.1663,x:159.2,y:221.9},0).wait(1).to({rotation:-1.6831,x:158.75,y:221.25},0).wait(1).to({rotation:-2.3287,x:158.2,y:220.3},0).wait(1).to({rotation:-3.1089,x:157.55,y:219.2},0).wait(1).to({rotation:-4.0102,x:156.75,y:218},0).wait(1).to({rotation:-4.9884,x:156,y:216.65},0).wait(1).to({rotation:-5.9707,x:155.2,y:215.35},0).wait(1).to({rotation:-6.8799,x:154.4,y:214},0).wait(1).to({rotation:-7.6639,x:153.7,y:212.9},0).wait(1).to({rotation:-8.3037,x:153.15,y:212},0).wait(1).to({rotation:-8.8037,x:152.75,y:211.4},0).wait(1).to({rotation:-9.1786,x:152.4,y:210.85},0).wait(1).to({rotation:-9.4454,x:152.2,y:210.45},0).wait(1).to({rotation:-9.6202,x:152.05,y:210.2},0).wait(1).to({rotation:-9.7169,x:151.95,y:210.1},0).wait(1).to({rotation:-9.7469,x:152},0).wait(1).to({rotation:-9.728,x:151.95},0).wait(1).to({rotation:-9.668,x:152.05,y:210.2},0).wait(1).to({rotation:-9.5614,x:152.1,y:210.3},0).wait(1).to({rotation:-9.4018,x:152.25,y:210.6},0).wait(1).to({rotation:-9.1815,x:152.45,y:210.85},0).wait(1).to({rotation:-8.8917,x:152.7,y:211.2},0).wait(1).to({rotation:-8.5226,x:152.95,y:211.75},0).wait(1).to({rotation:-8.0638,x:153.35,y:212.4},0).wait(1).to({rotation:-7.5063,x:153.85,y:213.2},0).wait(1).to({rotation:-6.8454,x:154.4,y:214.1},0).wait(1).to({rotation:-6.0869,x:155.05,y:215.1},0).wait(1).to({rotation:-5.2532,x:155.75,y:216.25},0).wait(1).to({rotation:-4.3862,x:156.45,y:217.5},0).wait(1).to({rotation:-3.5395,x:157.2,y:218.65},0).wait(1).to({rotation:-2.7615,x:157.8,y:219.7},0).wait(1).to({rotation:-2.083,x:158.45,y:220.65},0).wait(1).to({rotation:-1.5153,x:158.95,y:221.45},0).wait(1).to({rotation:-1.0558,x:159.3,y:222.1},0).wait(1).to({rotation:-0.6953,x:159.6,y:222.55},0).wait(1).to({rotation:-0.4225,x:159.85,y:222.9},0).wait(1).to({rotation:-0.226,x:159.95,y:223.25},0).wait(1).to({rotation:-0.0957,x:160.1,y:223.4},0).wait(1).to({rotation:-0.0228,x:160.15,y:223.5},0).wait(1).to({rotation:0,x:160.2,y:223.55},0).wait(10));

	// sniegas5
	this.instance_3 = new lib.sniegas();
	this.instance_3.setTransform(1553.6,315.2,0.9069,0.9069,174.8081);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(150));

	// sniegas4
	this.instance_4 = new lib.sniegas();
	this.instance_4.setTransform(877.6,-82.75,1,1,4.2651);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(150));

	// sniegas3
	this.instance_5 = new lib.sniegas();
	this.instance_5.setTransform(1243.55,199.2,1,1,-164.5115);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(150));

	// sniegas2
	this.instance_6 = new lib.sniegas();
	this.instance_6.setTransform(1072.05,145.95,1,1,-168.288);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(150));

	// sniegas
	this.instance_7 = new lib.sniegas();
	this.instance_7.setTransform(589.7,68.25,0.8661,0.8661,42.6746);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(150));

	// CTA
	this.instance_8 = new lib.CTA("synched",0);
	this.instance_8.setTransform(1069.15,339.4,1,1,0,0,0,94.9,25.9);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(17).to({_off:false},0).wait(1).to({y:336.25},0).wait(1).to({y:332.85},0).wait(1).to({y:329.2},0).wait(1).to({y:325.3},0).wait(1).to({y:321.25},0).wait(1).to({y:317},0).wait(1).to({y:312.6},0).wait(1).to({y:308.1},0).wait(1).to({y:303.6},0).wait(1).to({y:299.05},0).wait(1).to({y:294.5},0).wait(1).to({y:290.1},0).wait(1).to({y:285.8},0).wait(1).to({y:281.65},0).wait(1).to({y:277.65},0).wait(1).to({y:273.95},0).wait(1).to({y:270.45},0).wait(1).to({y:267.2},0).wait(1).to({y:264.2},0).wait(1).to({y:261.5},0).wait(1).to({y:259.1},0).wait(1).to({y:256.95},0).wait(1).to({y:255.1},0).wait(1).to({y:253.5},0).wait(1).to({y:252.15},0).wait(1).to({y:251.1},0).wait(1).to({y:250.3},0).wait(1).to({y:249.7},0).wait(1).to({y:249.4},0).wait(1).to({y:249.3},0).wait(91).to({startPosition:0},0).to({alpha:0},11).wait(1));

	// kortele
	this.instance_9 = new lib.kortele_1("synched",0);
	this.instance_9.setTransform(915.3,179.95,1,1,0,0,0,272.5,193.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(150));

	// tx4
	this.instance_10 = new lib.tx4("synched",0);
	this.instance_10.setTransform(521.8,268.65,1,1,0,0,0,185.8,15.6);
	this.instance_10.alpha = 0;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(3).to({_off:false},0).wait(1).to({regX:185.9,x:521.9,y:264.75,alpha:0.1814},0).wait(1).to({y:261.65,alpha:0.3268},0).wait(1).to({y:259.1,alpha:0.4445},0).wait(1).to({y:257.05,alpha:0.5408},0).wait(1).to({y:255.35,alpha:0.6201},0).wait(1).to({y:253.95,alpha:0.686},0).wait(1).to({y:252.75,alpha:0.7408},0).wait(1).to({y:251.8,alpha:0.7868},0).wait(1).to({y:250.95,alpha:0.8254},0).wait(1).to({y:250.25,alpha:0.8578},0).wait(1).to({y:249.7,alpha:0.8851},0).wait(1).to({y:249.2,alpha:0.908},0).wait(1).to({y:248.8,alpha:0.9272},0).wait(1).to({y:248.45,alpha:0.9432},0).wait(1).to({y:248.15,alpha:0.9565},0).wait(1).to({y:247.9,alpha:0.9675},0).wait(1).to({y:247.75,alpha:0.9764},0).wait(1).to({y:247.6,alpha:0.9835},0).wait(1).to({y:247.45,alpha:0.9891},0).wait(1).to({y:247.35,alpha:0.9934},0).wait(1).to({y:247.3,alpha:0.9964},0).wait(1).to({y:247.25,alpha:0.9985},0).wait(1).to({alpha:0.9996},0).wait(1).to({regX:185.8,x:521.8,alpha:1},0).wait(105).to({startPosition:0},0).to({alpha:0},17).wait(1));

	// tx3
	this.instance_11 = new lib.tx3("synched",0);
	this.instance_11.setTransform(470.1,164.4,1,1,0,0,0,130.7,22.9);
	this.instance_11.alpha = 0;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(2).to({_off:false},0).wait(1).to({regY:23,y:166.8,alpha:0.1814},0).wait(1).to({y:168.65,alpha:0.3268},0).wait(1).to({y:170.1,alpha:0.4445},0).wait(1).to({y:171.35,alpha:0.5408},0).wait(1).to({y:172.35,alpha:0.6201},0).wait(1).to({y:173.2,alpha:0.686},0).wait(1).to({y:173.9,alpha:0.7408},0).wait(1).to({y:174.45,alpha:0.7868},0).wait(1).to({y:174.95,alpha:0.8254},0).wait(1).to({y:175.35,alpha:0.8578},0).wait(1).to({y:175.7,alpha:0.8851},0).wait(1).to({y:176,alpha:0.908},0).wait(1).to({y:176.25,alpha:0.9272},0).wait(1).to({y:176.45,alpha:0.9432},0).wait(1).to({y:176.6,alpha:0.9565},0).wait(1).to({y:176.75,alpha:0.9675},0).wait(1).to({y:176.9,alpha:0.9764},0).wait(1).to({y:176.95,alpha:0.9835},0).wait(1).to({y:177.05,alpha:0.9891},0).wait(1).to({y:177.1,alpha:0.9934},0).wait(1).to({y:177.15,alpha:0.9964},0).wait(1).to({alpha:0.9985},0).wait(1).to({alpha:0.9996},0).wait(1).to({regY:22.9,y:177.1,alpha:1},0).wait(104).to({startPosition:0},0).to({alpha:0},17).to({_off:true},1).wait(2));

	// tx2
	this.instance_12 = new lib.tx2("synched",0);
	this.instance_12.setTransform(629.05,100.4,1,1,0,0,0,84.3,22.4);
	this.instance_12.alpha = 0;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1).to({_off:false},0).wait(1).to({y:102.7,alpha:0.1814},0).wait(1).to({y:104.55,alpha:0.3268},0).wait(1).to({y:106,alpha:0.4445},0).wait(1).to({y:107.25,alpha:0.5408},0).wait(1).to({y:108.25,alpha:0.6201},0).wait(1).to({y:109.1,alpha:0.686},0).wait(1).to({y:109.8,alpha:0.7408},0).wait(1).to({y:110.35,alpha:0.7868},0).wait(1).to({y:110.85,alpha:0.8254},0).wait(1).to({y:111.25,alpha:0.8578},0).wait(1).to({y:111.6,alpha:0.8851},0).wait(1).to({y:111.9,alpha:0.908},0).wait(1).to({y:112.15,alpha:0.9272},0).wait(1).to({y:112.35,alpha:0.9432},0).wait(1).to({y:112.5,alpha:0.9565},0).wait(1).to({y:112.65,alpha:0.9675},0).wait(1).to({y:112.8,alpha:0.9764},0).wait(1).to({y:112.85,alpha:0.9835},0).wait(1).to({y:112.95,alpha:0.9891},0).wait(1).to({y:113,alpha:0.9934},0).wait(1).to({y:113.05,alpha:0.9964},0).wait(1).to({alpha:0.9985},0).wait(1).to({alpha:0.9996},0).wait(1).to({y:113.1,alpha:1},0).wait(103).to({startPosition:0},0).to({alpha:0},17).to({_off:true},1).wait(4));

	// tx1
	this.instance_13 = new lib.tx1("synched",0);
	this.instance_13.setTransform(429.35,100.9,1,1,0,0,0,93.3,22.9);
	this.instance_13.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1).to({regY:23,y:103.3,alpha:0.1814},0).wait(1).to({y:105.15,alpha:0.3268},0).wait(1).to({y:106.6,alpha:0.4445},0).wait(1).to({y:107.85,alpha:0.5408},0).wait(1).to({y:108.85,alpha:0.6201},0).wait(1).to({y:109.7,alpha:0.686},0).wait(1).to({y:110.4,alpha:0.7408},0).wait(1).to({y:110.95,alpha:0.7868},0).wait(1).to({y:111.45,alpha:0.8254},0).wait(1).to({y:111.85,alpha:0.8578},0).wait(1).to({y:112.2,alpha:0.8851},0).wait(1).to({y:112.5,alpha:0.908},0).wait(1).to({y:112.75,alpha:0.9272},0).wait(1).to({y:112.95,alpha:0.9432},0).wait(1).to({y:113.1,alpha:0.9565},0).wait(1).to({y:113.25,alpha:0.9675},0).wait(1).to({y:113.4,alpha:0.9764},0).wait(1).to({y:113.45,alpha:0.9835},0).wait(1).to({y:113.55,alpha:0.9891},0).wait(1).to({y:113.6,alpha:0.9934},0).wait(1).to({y:113.65,alpha:0.9964},0).wait(1).to({alpha:0.9985},0).wait(1).to({alpha:0.9996},0).wait(1).to({regY:22.9,y:113.6,alpha:1},0).wait(102).to({startPosition:0},0).to({alpha:0},17).to({_off:true},1).wait(6));

	// logo
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AkDlJIEDEDIEEkEIAACPIkEEDIiaibIAAE1IhpBpg");
	this.shape.setTransform(86.375,85.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("ACoErIg4iEIjdAAIg6CEIhwAAIEYpVIEXJVgABIBJIhHifIhFCfICMAAg");
	this.shape_1.setTransform(246.475,81.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AisDTQhUhWAAh8QAAiABVhUQBVhWCAAAQBrAABdBAIgyBNQhHgvhPAAQhTAAg3A8Qg2A6AABWQAABUA3A7QA4A8BRAAQAcAAAegIQAggIAZgPIAAh9IhqAAIAAheIDOAAIAAELQhsBNhrAAQiBAAhVhXg");
	this.shape_2.setTransform(188.725,82.625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AizEiIAApDIFfAAIAABeIj2AAIAACVIDYAAIAABeIjYAAIAACUID+AAIAABeg");
	this.shape_3.setTransform(138.925,82.625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgXAcIAGgIQAIAGAJAAQANAAAAgKQgBgGgQgHQgRgGAAgMQAAgJAHgGQAGgEAJAAQALAAAKAHIgGAIQgHgGgIAAQgLAAAAAKQAAAFAQAGQASAGgBAOQAAATgXAAQgNAAgKgHg");
	this.shape_4.setTransform(246.25,132.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgTAeQgHgGAAgJQAAgUAdAAIANABIAAgHQAAgGgFgEQgEgEgGAAQgKAAgHAHIgGgGQAKgKANAAQALAAAHAGQAIAHAAAKIAAAsIgLAAIAAgIQgHAKgMAAQgKAAgGgFgAgPAPQAAAEAEAEQAEADAFAAQAIAAAFgFQAFgEAAgFIAAgIIgNgBQgSAAAAAMg");
	this.shape_5.setTransform(239.525,132.375);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgUAiIAAhBIALAAIAAAKQACgFAFgDQAEgEAGAAQAFAAAIAFIgGAHQgDgDgHAAQgFAAgFAJQgEAHAAAIIAAAig");
	this.shape_6.setTransform(233.75,132.275);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgHAlQgDgFAAgOIAAgfIgLAAIAAgJIALAAIAAgWIAKAAIAAAWIARAAIAAAJIgRAAIAAAfQAAASAHAAQAFAAAFgFIAFAIQgJAGgGAAQgKABgEgJg");
	this.shape_7.setTransform(228.05,131.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AAQAiIAAgrQAAgGgEgEQgDgFgHAAQgHAAgFAIQgFAHAAAJIAAAiIgLAAIAAhBIALAAIAAAKQAHgMANAAQAJAAAHAHQAGAHAAAKIAAArg");
	this.shape_8.setTransform(221.9,132.275);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgWAZQgKgKAAgPQAAgOAKgKQAJgKAOAAQANAAAJAJQAKAKAAAPIg2AAQAAAKAIAIQAGAIAKAAQANAAAHgGIAGAHQgLAIgQAAQgOAAgKgKgAgUgIIAqAAQgEgRgRAAQgPAAgGARg");
	this.shape_9.setTransform(214.2,132.375);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgSAZQgKgLAAgOQAAgOAKgKQAKgKAOAAQALAAAKAGIgFAIQgIgFgIAAQgJAAgHAIQgGAHAAAKQAAAKAGAIQAHAIAJAAQAJAAAIgGIAGAHQgLAIgMAAQgOAAgKgKg");
	this.shape_10.setTransform(207.125,132.375);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgYAZQgKgLAAgOQAAgNAKgLQALgKANAAQAPAAAKAKQAKAKAAAOQAAAOgKALQgKAKgPAAQgOAAgKgKgAgQgRQgHAIAAAJQAAAKAHAIQAHAIAJAAQAKAAAHgIQAHgIAAgKQAAgJgHgIQgHgIgKAAQgJAAgHAIg");
	this.shape_11.setTransform(195.625,132.375);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgEAzIAAhCIAJAAIAABCgAgFgrQgBgHAGABQAGgBAAAHQAAAGgGABQgGgBABgGg");
	this.shape_12.setTransform(189.8,130.65);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAQAzIgjggIAAAgIgLAAIAAhlIALAAIAABAIAegcIAOAAIghAeIAnAjg");
	this.shape_13.setTransform(184.775,130.6);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgFAzIAAhCIAKAAIAABCgAgFgrQAAgHAFABQAGgBAAAHQAAAGgGABQgFgBAAgGg");
	this.shape_14.setTransform(178.975,130.65);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgTAeQgHgGAAgJQAAgUAdAAIANABIAAgHQAAgGgFgEQgEgEgGAAQgJAAgIAHIgGgGQAKgKANAAQALAAAHAGQAIAHAAAKIAAAsIgLAAIAAgIQgHAKgMAAQgKAAgGgFgAgPAPQAAAEAEAEQAEADAFAAQAIAAAFgFQAFgEAAgFIAAgIIgNgBQgSAAAAAMg");
	this.shape_15.setTransform(173.625,132.375);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgEAzIAAhlIAJAAIAABlg");
	this.shape_16.setTransform(168.65,130.6);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgTAeQgHgGAAgJQAAgUAdAAIANABIAAgHQAAgGgFgEQgEgEgGAAQgKAAgHAHIgGgGQAKgKANAAQALAAAHAGQAIAHAAAKIAAAsIgLAAIAAgIQgHAKgMAAQgKAAgGgFgAgPAPQAAAEAEAEQAEADAFAAQAIAAAFgFQAFgEAAgFIAAgIIgNgBQgSAAAAAMg");
	this.shape_17.setTransform(163.425,132.375);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgfgiIAMAAIATAtIAUgtIAMAAIggBFg");
	this.shape_18.setTransform(156.55,132.525);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgWAcIAFgIQAHAGAKAAQAMAAAAgKQAAgGgQgHQgRgGAAgMQAAgKAHgFQAGgEAJAAQALAAAKAHIgFAIQgIgGgIAAQgLAAAAAKQAAAFAQAGQARAGAAAOQAAATgXAAQgNAAgJgHg");
	this.shape_19.setTransform(149.825,132.375);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgEAzIAAhCIAKAAIAABCgAgFgrQgBgHAGABQAGgBABAHQgBAGgGABQgGgBABgGg");
	this.shape_20.setTransform(145.15,130.65);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgTAeQgHgGAAgJQAAgUAdAAIANABIAAgHQAAgGgFgEQgEgEgGAAQgKAAgHAHIgHgGQALgKANAAQALAAAHAGQAIAHAAAKIAAAsIgLAAIAAgIQgHAKgMAAQgKAAgGgFgAgPAPQAAAEAEAEQAEADAEAAQAIAAAGgFQAFgEAAgFIAAgIIgNgBQgSAAAAAMg");
	this.shape_21.setTransform(139.825,132.375);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgFAzIAAhlIAKAAIAABlg");
	this.shape_22.setTransform(134.85,130.6);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgUAiIAAhBIAKAAIAAAKQADgFAFgDQAEgEAFAAQAHAAAHAFIgGAHQgEgDgGAAQgGAAgEAJQgFAHAAAIIAAAig");
	this.shape_23.setTransform(127.35,132.275);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgEAzIAAhCIAKAAIAABCgAgGgrQAAgHAGABQAGgBABAHQgBAGgGABQgGgBAAgGg");
	this.shape_24.setTransform(122.55,130.65);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgWAcIAEgIQAJAGAJAAQANAAAAgKQAAgGgRgHQgRgGAAgMQgBgKAIgFQAGgEAIAAQAMAAAKAHIgGAIQgHgGgJAAQgLAAAAAKQAAAFARAGQASAGAAAOQAAATgYAAQgNAAgJgHg");
	this.shape_25.setTransform(114.1,132.375);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgYAZQgKgLAAgOQAAgNAKgLQALgKANAAQAPAAAKAKQAKAKAAAOQAAAOgKALQgKAKgPAAQgOAAgKgKgAgQgRQgHAIAAAJQAAAKAHAIQAHAIAJAAQAKAAAHgIQAHgIAAgKQAAgJgHgIQgHgIgKAAQgJAAgHAIg");
	this.shape_26.setTransform(106.875,132.375);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgSAtIAAAFIgLAAIAAhlIALAAIAAAoQAIgGAKAAQALAAAKAKQAJAJAAAPQAAAOgJAKQgKALgLAAQgKAAgIgHgAgSAAIAAAjQAIAIAIgBQAIABAHgIQAGgHAAgLQAAgKgGgHQgHgIgIAAQgIAAgIAIg");
	this.shape_27.setTransform(98.875,130.7);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgaAyIAUgsIgYg3IALAAIATAsIAUgsIALAAIguBjg");
	this.shape_28.setTransform(91.375,134.025);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AAQAzIgjggIAAAgIgLAAIAAhlIALAAIAABAIAegcIAOAAIghAeIAnAjg");
	this.shape_29.setTransform(84.425,130.6);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgWAZQgKgKAAgPQAAgOAJgKQAKgKAOAAQAOAAAJAJQAJAKAAAPIg2AAQABAKAHAIQAHAIAJAAQANAAAIgGIAFAHQgKAIgRAAQgNAAgLgKgAgMgUQgGAFgCAHIAqAAQgEgRgRAAQgHAAgGAFg");
	this.shape_30.setTransform(76.275,132.375);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgUAiIAAhBIALAAIAAAKQACgFAFgDQAEgEAFAAQAHAAAHAFIgGAHQgDgDgHAAQgGAAgEAJQgEAHAAAIIAAAig");
	this.shape_31.setTransform(70.2,132.275);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgdAzIAAhjIAKAAIAAAFQAIgHAKAAQAMAAAKALQAJALAAAOQAAAOgJAJQgKALgMAAQgKAAgIgHIAAAmgAgTghIAAAkQAJAHAHAAQAJAAAGgHQAHgHAAgKQAAgLgHgHQgGgIgJAAQgHAAgJAHg");
	this.shape_32.setTransform(63.325,133.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(150));

	// BG
	this.instance_14 = new lib.BG();

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(150));

	// stageBackground
	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1,3,true).p("EhfTgY/MC+nAAAMAAAAx/Mi+nAAAg");
	this.shape_33.setTransform(600,150);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("EhfTAZAMAAAgx/MC+nAAAMAAAAx/g");
	this.shape_34.setTransform(600,150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_34},{t:this.shape_33}]}).wait(150));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(541.1,-72.4,1012.4999999999999,612.5);
// library properties:
lib.properties = {
	id: '55C023416E8C3745A254811BBD683FC4',
	width: 1200,
	height: 300,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Group_0.png", id:"Group_0"},
		{src:"images/Image.png", id:"Image"},
		{src:"images/BG.jpg", id:"BG"},
		{src:"images/kortele.png", id:"kortele"},
		{src:"images/pagaliukas.png", id:"pagaliukas"},
		{src:"images/Snaige_1.png", id:"Snaige_1"},
		{src:"images/Snaige_2.png", id:"Snaige_2"},
		{src:"images/Snaige_3.png", id:"Snaige_3"},
		{src:"images/Snaige_4.png", id:"Snaige_4"},
		{src:"images/sniegas.png", id:"sniegas"},
		{src:"images/ZV1.png", id:"ZV1"},
		{src:"images/ZV2.png", id:"ZV2"},
		{src:"images/ZV3.png", id:"ZV3"},
		{src:"images/ZV4.png", id:"ZV4"},
		{src:"images/ZV5.png", id:"ZV5"},
		{src:"images/ZV_randomine.png", id:"ZV_randomine"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['55C023416E8C3745A254811BBD683FC4'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;