(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"StPeter_WebBanner_atlas_1", frames: [[0,0,1962,1068]]},
		{name:"StPeter_WebBanner_atlas_2", frames: [[0,0,1962,1068]]},
		{name:"StPeter_WebBanner_atlas_3", frames: [[0,0,1962,1068]]},
		{name:"StPeter_WebBanner_atlas_4", frames: [[0,0,1920,1080]]},
		{name:"StPeter_WebBanner_atlas_5", frames: [[0,0,1920,1080]]},
		{name:"StPeter_WebBanner_atlas_6", frames: [[0,0,1920,1080]]},
		{name:"StPeter_WebBanner_atlas_7", frames: [[0,0,1920,1080]]},
		{name:"StPeter_WebBanner_atlas_8", frames: [[0,0,1920,1080]]},
		{name:"StPeter_WebBanner_atlas_9", frames: [[0,0,1920,1080]]},
		{name:"StPeter_WebBanner_atlas_10", frames: [[0,0,1920,1080]]},
		{name:"StPeter_WebBanner_atlas_11", frames: [[1082,867,588,182],[1082,1191,632,162],[1082,1355,867,88],[1082,1445,603,67],[1672,867,331,322],[0,0,1080,1920],[1082,0,893,865]]}
];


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



(lib.CachedBmp_5 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_11"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_6 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_11"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_3 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_11"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_2 = function() {
	this.initialize(img.CachedBmp_2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2265,305);


(lib.CachedBmp_1 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_11"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ALiteralWheel = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_11"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.BACKCASKET = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.BackdropColor = function() {
	this.initialize(img.BackdropColor);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2185,1253);


(lib.FRAME1 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_4"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.FRAME2 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_5"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.FRAME3 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_6"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.FRAME4 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_7"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.FRAME5 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_8"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.FRAME6 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_9"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.FRAME7 = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_10"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.FRONTCASKET = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.GreenWhiteWatercolorMemorialYourStory = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_11"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.GROUND = function() {
	this.initialize(img.GROUND);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2185,1253);


(lib.MAINHEARSE = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.StPeterMain = function() {
	this.initialize(ss["StPeter_WebBanner_atlas_11"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();
// helper functions:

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


(lib.Wheel = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ALiteralWheel();
	this.instance.setTransform(0,0,0.3018,0.3018);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,99.9,97.2);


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
	this.instance = new lib.CachedBmp_5();
	this.instance.setTransform(3.65,2.95,0.125,0.125);

	this.instance_1 = new lib.CachedBmp_6();
	this.instance_1.setTransform(0,0,0.125,0.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,0,79,25.7), null);


(lib.Strikethrough = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFC500").s().p("AxQAVIAAgpMAihAAAIAAApg");
	this.shape.setTransform(110.5,5.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,3,221,4.3);


(lib.MainTagline2 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.CachedBmp_3();
	this.instance.setTransform(-75.05,-7.65,0.3333,0.3333);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.MainTagline2, new cjs.Rectangle(-75,-7.6,289,29.299999999999997), null);


(lib.Mainheadline = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.CachedBmp_2();
	this.instance.setTransform(3.35,0,0.1078,0.1078);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Mainheadline, new cjs.Rectangle(3.4,0,244,32.9), null);


(lib.Ground = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.GROUND();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,2185,1253);


(lib.CasketBack = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.BACKCASKET();
	this.instance.setTransform(0,0,0.2141,0.2141);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,420.2,228.7);


(lib.Hearse = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// WheelLayer_copy
	this.instance = new lib.Wheel("synched",0);
	this.instance.setTransform(136.8,178.35,1,1,0,0,0,50,48.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:49.9,rotation:11.4286,x:136.65},0).wait(1).to({rotation:22.8572,x:136.7},0).wait(1).to({rotation:34.2857,y:178.3},0).wait(1).to({rotation:45.7143},0).wait(1).to({rotation:57.1429,y:178.25},0).wait(1).to({rotation:68.5715},0).wait(1).to({rotation:80,y:178.3},0).wait(1).to({rotation:91.4286},0).wait(1).to({rotation:102.8572},0).wait(1).to({rotation:114.2858,x:136.75},0).wait(1).to({rotation:125.7144},0).wait(1).to({rotation:137.1429},0).wait(1).to({rotation:148.5715},0).wait(1).to({rotation:160.0001,x:136.8},0).wait(1).to({rotation:171.4287,x:136.75,y:178.35},0).wait(1).to({rotation:182.8573,y:178.3},0).wait(1).to({rotation:194.2858,x:136.8,y:178.35},0).wait(1).to({rotation:205.7144},0).wait(1).to({rotation:217.143,x:136.75},0).wait(1).to({rotation:228.5716,x:136.8,y:178.4},0).wait(1).to({rotation:240.0001,x:136.75},0).wait(1).to({rotation:251.4287,x:136.7,y:178.35},0).wait(1).to({rotation:262.8573,y:178.4},0).wait(1).to({rotation:274.2859,x:136.75},0).wait(1).to({rotation:285.7145,x:136.7,y:178.35},0).wait(1).to({rotation:297.143},0).wait(1).to({rotation:308.5716,y:178.4},0).wait(1).to({rotation:320.0002},0).wait(1).to({rotation:331.4288,x:136.65},0).wait(1).to({rotation:342.8573,y:178.35},0).wait(1).to({rotation:354.2859,x:136.7},0).wait(1).to({rotation:365.7145,x:136.65,y:178.3},0).wait(1).to({rotation:377.1431},0).wait(1).to({rotation:388.5717},0).wait(1).to({rotation:400.0002,x:136.7},0).wait(1).to({rotation:411.4288,y:178.25},0).wait(1).to({rotation:422.8574},0).wait(1).to({rotation:434.286,y:178.3},0).wait(1).to({rotation:445.7145,x:136.75},0).wait(1).to({rotation:457.1431,y:178.25},0).wait(1).to({rotation:468.5717},0).wait(1).to({rotation:480.0003},0).wait(1).to({rotation:491.4289,y:178.3},0).wait(1).to({rotation:502.8574},0).wait(1).to({rotation:514.286},0).wait(1).to({rotation:525.7146},0).wait(1).to({rotation:537.1432,x:136.8,y:178.35},0).wait(1).to({rotation:548.5718,x:136.75},0).wait(1).to({rotation:560.0003,y:178.4},0).wait(1).to({rotation:571.4289},0).wait(1).to({rotation:582.8575,y:178.35},0).wait(1).to({rotation:594.2861,x:136.7,y:178.4},0).wait(1).to({rotation:605.7146,x:136.75,y:178.35},0).wait(1).to({rotation:617.1432,y:178.4},0).wait(1).to({rotation:628.5718,y:178.35},0).wait(1).to({rotation:640.0004,x:136.7,y:178.4},0).wait(1).to({rotation:651.429,x:136.75,y:178.35},0).wait(1).to({rotation:662.8575,x:136.65},0).wait(1).to({rotation:674.2861,x:136.7,y:178.4},0).wait(1).to({rotation:685.7147,x:136.75,y:178.35},0).wait(1).to({rotation:697.1433,x:136.7},0).wait(1).to({rotation:708.5718},0).wait(1).to({rotation:720.0004,y:178.3},0).wait(1).to({rotation:731.429,x:136.65,y:178.35},0).to({_off:true},1).wait(62));

	// WheelLayer
	this.instance_1 = new lib.Wheel("synched",0);
	this.instance_1.setTransform(408,181.6,1,1,0,0,0,50,48.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:49.9,rotation:11.4286,x:407.85},0).wait(1).to({rotation:22.8572,x:407.9},0).wait(1).to({rotation:34.2857,y:181.55},0).wait(1).to({rotation:45.7143},0).wait(1).to({rotation:57.1429,y:181.5},0).wait(1).to({rotation:68.5715},0).wait(1).to({rotation:80,y:181.55},0).wait(1).to({rotation:91.4286},0).wait(1).to({rotation:102.8572},0).wait(1).to({rotation:114.2858,x:407.95},0).wait(1).to({rotation:125.7144},0).wait(1).to({rotation:137.1429},0).wait(1).to({rotation:148.5715},0).wait(1).to({rotation:160.0001,x:408},0).wait(1).to({rotation:171.4287,x:407.95,y:181.6},0).wait(1).to({rotation:182.8573,y:181.55},0).wait(1).to({rotation:194.2858,x:408,y:181.6},0).wait(1).to({rotation:205.7144},0).wait(1).to({rotation:217.143,x:407.95},0).wait(1).to({rotation:228.5716,x:408,y:181.65},0).wait(1).to({rotation:240.0001,x:407.95},0).wait(1).to({rotation:251.4287,x:407.9,y:181.6},0).wait(1).to({rotation:262.8573,y:181.65},0).wait(1).to({rotation:274.2859,x:407.95},0).wait(1).to({rotation:285.7145,x:407.9,y:181.6},0).wait(1).to({rotation:297.143},0).wait(1).to({rotation:308.5716,y:181.65},0).wait(1).to({rotation:320.0002},0).wait(1).to({rotation:331.4288,x:407.85},0).wait(1).to({rotation:342.8573,y:181.6},0).wait(1).to({rotation:354.2859,x:407.9},0).wait(1).to({rotation:365.7145,x:407.85,y:181.55},0).wait(1).to({rotation:377.1431},0).wait(1).to({rotation:388.5717},0).wait(1).to({rotation:400.0002,x:407.9},0).wait(1).to({rotation:411.4288,y:181.5},0).wait(1).to({rotation:422.8574},0).wait(1).to({rotation:434.286,y:181.55},0).wait(1).to({rotation:445.7145,x:407.95},0).wait(1).to({rotation:457.1431,y:181.5},0).wait(1).to({rotation:468.5717},0).wait(1).to({rotation:480.0003},0).wait(1).to({rotation:491.4289,y:181.55},0).wait(1).to({rotation:502.8574},0).wait(1).to({rotation:514.286},0).wait(1).to({rotation:525.7146},0).wait(1).to({rotation:537.1432,x:408,y:181.6},0).wait(1).to({rotation:548.5718,x:407.95},0).wait(1).to({rotation:560.0003,y:181.65},0).wait(1).to({rotation:571.4289},0).wait(1).to({rotation:582.8575,y:181.6},0).wait(1).to({rotation:594.2861,x:407.9,y:181.65},0).wait(1).to({rotation:605.7146,x:407.95,y:181.6},0).wait(1).to({rotation:617.1432,y:181.65},0).wait(1).to({rotation:628.5718,y:181.6},0).wait(1).to({rotation:640.0004,x:407.9,y:181.65},0).wait(1).to({rotation:651.429,x:407.95,y:181.6},0).wait(1).to({rotation:662.8575,x:407.85},0).wait(1).to({rotation:674.2861,x:407.9,y:181.65},0).wait(1).to({rotation:685.7147,x:407.95,y:181.6},0).wait(1).to({rotation:697.1433,x:407.9},0).wait(1).to({rotation:708.5718},0).wait(1).to({rotation:720.0004,y:181.55},0).wait(1).to({rotation:731.429,x:407.85,y:181.6},0).to({_off:true},1).wait(62));

	// MainCar
	this.instance_2 = new lib.MAINHEARSE();
	this.instance_2.setTransform(0,0,0.2604,0.2604);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(64).to({_off:true},1).wait(62));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,510.9,278.1);


(lib.CasketFront = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// CasketFront
	this.instance = new lib.FRONTCASKET();
	this.instance.setTransform(6,0,0.2151,0.2151);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(449).to({_off:true},1).wait(26));

	// Person
	this.instance_1 = new lib.FRAME1();
	this.instance_1.setTransform(153.85,51.25,0.0646,0.0646,6.4269);

	this.instance_2 = new lib.FRAME2();
	this.instance_2.setTransform(141.05,60.4,0.0718,0.0718,2.9955);

	this.instance_3 = new lib.FRAME3();
	this.instance_3.setTransform(145.45,64.85,0.066,0.066,3.7003);

	this.instance_4 = new lib.FRAME4();
	this.instance_4.setTransform(144.65,65.2,0.0664,0.0664,3.2017);

	this.instance_5 = new lib.FRAME5();
	this.instance_5.setTransform(144,70,0.0649,0.0649);

	this.instance_6 = new lib.FRAME6();
	this.instance_6.setTransform(144,69,0.0652,0.0652);

	this.instance_7 = new lib.FRAME7();
	this.instance_7.setTransform(145,72,0.0618,0.0618);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1,p:{x:153.85,y:51.25}}]}).to({state:[{t:this.instance_2,p:{x:141.05,y:60.4}}]},81).to({state:[{t:this.instance_3,p:{x:145.45,y:64.85}}]},7).to({state:[{t:this.instance_4}]},7).to({state:[{t:this.instance_5}]},21).to({state:[{t:this.instance_6,p:{x:144,y:69}}]},20).to({state:[{t:this.instance_7,p:{x:145,y:72}}]},8).to({state:[{t:this.instance_6,p:{x:143,y:69}}]},11).to({state:[{t:this.instance_7,p:{x:144,y:73}}]},7).to({state:[{t:this.instance_6,p:{x:143,y:69}}]},13).to({state:[{t:this.instance_7,p:{x:144,y:72}}]},10).to({state:[{t:this.instance_6,p:{x:142,y:68}}]},15).to({state:[{t:this.instance_7,p:{x:144,y:71}}]},8).to({state:[{t:this.instance_3,p:{x:145.8,y:66.8}}]},10).to({state:[{t:this.instance_2,p:{x:141.95,y:62.2}}]},8).to({state:[{t:this.instance_1,p:{x:154.5,y:54.5}}]},14).to({state:[{t:this.instance_1,p:{x:154.5,y:54.5}}]},209).to({state:[]},1).wait(26));

	// CasketBack
	this.instance_8 = new lib.CasketBack("synched",0);
	this.instance_8.setTransform(216.05,114.45,0.9845,0.9845,0,0,0,210.1,114.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(449).to({startPosition:0},0).to({_off:true},1).wait(26));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,428.1,229.8);


(lib.ButtonAnimation = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// MainBTN
	this.inquireBTN = new lib.Symbol1();
	this.inquireBTN.name = "inquireBTN";
	this.inquireBTN.setTransform(0.75,-13.85,1,1,0,0,0,39.1,0.1);
	new cjs.ButtonHelper(this.inquireBTN, 0, 1, 1);

	this.inquireBTN_1 = new lib.Symbol1();
	this.inquireBTN_1.name = "inquireBTN_1";
	this.inquireBTN_1.setTransform(1.95,0,0.05,0.05,0,0,0,39,0);
	this.inquireBTN_1.alpha = 0;
	this.inquireBTN_1.filters = [new cjs.BlurFilter(15, 15, 3)];
	this.inquireBTN_1.cache(-2,-2,83,30);
	new cjs.ButtonHelper(this.inquireBTN_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.inquireBTN_1},{t:this.inquireBTN}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ButtonAnimation, new cjs.Rectangle(-40.3,-21,86,47), null);


(lib.MainBTN = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ButtonAnimation();
	this.instance.setTransform(39.45,14.05,1,1,0,0,0,1.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4,-9,95,55);


// stage content:
(lib.stpeter_final_animatedbanner = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [200];
	// timeline functions:
	this.frame_200 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.InquireBTN.on('click', function(){
		/*
		Loads the URL in a new browser window.
		*/
		window.open('https://www.stpeter.com.ph/', '_blank');
		});
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(200).call(this.frame_200).wait(251));

	// Call_to_Action
	this.InquireBTN = new lib.MainBTN();
	this.InquireBTN.name = "InquireBTN";
	this.InquireBTN.setTransform(393.95,389.7,2.6667,2.6667,0,0,0,39.6,12.8);
	this.InquireBTN._off = true;
	new cjs.ButtonHelper(this.InquireBTN, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.InquireBTN).wait(200).to({_off:false},0).wait(250).to({regX:39.5,x:398,y:381.2},0).wait(1));

	// Strikethrough
	this.instance = new lib.Strikethrough("synched",0);
	this.instance.setTransform(108.65,216.35,0.0579,2.6667,0,0,180,0,2.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(166).to({_off:false},0).wait(1).to({regX:110.5,regY:5.1,scaleX:0.202,skewY:0,x:128.6,y:224.3},0).wait(1).to({scaleX:0.462,x:156.65},0).wait(1).to({scaleX:0.7219,x:186.3},0).wait(1).to({scaleX:0.9819,x:217.4},0).wait(1).to({scaleX:1.2418,x:246.1},0).wait(1).to({scaleX:1.5017,x:274.85},0).wait(1).to({scaleX:1.7617,x:303.55},0).wait(1).to({scaleX:2.0216,x:332.3,y:224.6},0).wait(1).to({scaleX:2.2816,x:361,y:224.9},0).wait(1).to({scaleX:2.5415,x:389.75,y:225.15},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1));

	// Tagline
	this.instance_1 = new lib.MainTagline2();
	this.instance_1.setTransform(397.75,301.45,0.0406,0.0406,0,0,180,53,12.3);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(166).to({_off:false},0).wait(1).to({regX:69.4,regY:7,scaleX:0.087,scaleY:0.162,skewY:0,x:399.15,y:300.6},0).wait(1).to({scaleX:0.2147,scaleY:0.2833,x:401.25,y:299.95},0).wait(1).to({scaleX:0.3423,scaleY:0.4047,x:403.35,y:299.3},0).wait(1).to({scaleX:0.47,scaleY:0.526,x:405.45,y:298.65},0).wait(1).to({scaleX:0.5976,scaleY:0.6474,x:407.6,y:298},0).wait(1).to({scaleX:0.7253,scaleY:0.7687,x:409.65,y:297.35},0).wait(1).to({scaleX:0.8529,scaleY:0.8901,x:411.75,y:296.75},0).wait(1).to({scaleX:0.9806,scaleY:1.0114,x:413.85,y:296.1},0).wait(1).to({scaleX:1.1082,scaleY:1.1328,x:415.95,y:295.45},0).wait(1).to({scaleX:1.2359,scaleY:1.2541,x:418.05,y:294.8},0).wait(1).to({scaleX:1.3635,scaleY:1.3755,x:420.2,y:294.15},0).wait(1).to({scaleX:1.4912,scaleY:1.4968,x:422.25,y:293.5},0).wait(1).to({scaleX:1.6188,scaleY:1.6182,x:424.35,y:292.85},0).wait(1).to({scaleX:1.7465,scaleY:1.7395,x:426.45,y:292.25},0).wait(1).to({scaleX:1.8741,scaleY:1.8609,x:428.55,y:291.6},0).wait(1).to({scaleX:2.0017,scaleY:1.9822,x:430.65,y:290.95},0).wait(1).to({scaleX:2.1294,scaleY:2.1036,x:432.75,y:290.3},0).wait(1).to({scaleX:2.257,scaleY:2.2249,x:434.85,y:289.6},0).wait(267));

	// Headline
	this.instance_2 = new lib.CachedBmp_1();
	this.instance_2.setTransform(-2529.8,137.05,2.6667,2.6667);
	this.instance_2._off = true;

	this.instance_3 = new lib.Mainheadline();
	this.instance_3.setTransform(390.5,223.2,2.8799,2.8799,0,0,0,122,13.6);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(17).to({_off:false},0).wait(1).to({x:-2491.7177,y:136.9175},0).wait(1).to({x:-2446.5008,y:136.7603},0).wait(1).to({x:-2394.0355,y:136.5779},0).wait(1).to({x:-2334.5518,y:136.3711},0).wait(1).to({x:-2267.8196,y:136.1391},0).wait(1).to({x:-2193.8388,y:135.8819},0).wait(1).to({x:-2112.8397,y:135.6003},0).wait(1).to({x:-2024.5921,y:135.2935},0).wait(1).to({x:-1929.2111,y:134.9619},0).wait(1).to({x:-1826.6966,y:134.6055},0).wait(1).to({x:-1717.0486,y:134.2243},0).wait(1).to({x:-1600.1522,y:133.8179},0).wait(1).to({x:-1493.1396,y:133.4499},0).wait(1).to({x:-1484.7059},0).wait(1).to({x:-1475.8061},0).wait(1).to({x:-1466.455},0).wait(1).to({x:-1456.6378},0).wait(1).to({x:-1446.362},0).wait(1).to({x:-1435.6275},0).wait(1).to({x:-1424.4343},0).wait(1).to({x:-1412.7825},0).wait(1).to({x:-1400.6646},0).wait(1).to({x:-1388.1989},0).wait(1).to({x:-1376.081},0).wait(1).to({x:-1364.4292},0).wait(1).to({x:-1353.236},0).wait(1).to({x:-1342.5015},0).wait(1).to({x:-1332.2257},0).wait(1).to({x:-1322.4085},0).wait(1).to({x:-1313.0501},0).wait(1).to({x:-1246.2097},0).wait(1).to({x:-1143.6724},0).wait(1).to({x:-1046.7117},0).wait(1).to({x:-955.4175},0).wait(1).to({x:-869.6999},0).wait(1).to({x:-789.5589},0).wait(1).to({x:-714.9945},0).wait(1).to({x:-646.0067},0).wait(1).to({x:-582.5955},0).wait(1).to({x:-524.8508},0).wait(1).to({x:-472.6827},0).wait(1).to({x:-426.0912},0).wait(1).to({x:-409.9011},0).wait(2).to({_off:true},1).wait(388));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(63).to({_off:false},0).wait(1).to({regX:125.4,regY:16.4,x:400.25,y:231.25},0).wait(50).to({regX:122,regY:13.6,scaleX:3.0933,scaleY:3.0933,x:390.5,y:223.2},0).wait(1).to({regX:125.4,regY:16.4,scaleX:3.3066,scaleY:3.3066,x:401.75,y:232.5},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.3493,scaleY:3.3493,x:401.9,y:232.6},0).wait(1).to({scaleX:3.1786,scaleY:3.1786,x:401.25,y:232.1},0).wait(1).to({scaleX:3.0079,scaleY:3.0079,x:400.7,y:231.65},0).wait(1).to({scaleX:2.8373,scaleY:2.8373,x:400.1,y:231.15},0).wait(1).to({scaleX:2.6666,scaleY:2.6666,x:399.55,y:230.65},0).wait(1).to({scaleX:3.0933,scaleY:3.0933,x:400.95,y:231.85},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.9466,scaleY:3.9466,x:403.9,y:234.25},0).wait(1).to({scaleX:4.3733,scaleY:4.3733,x:405.3,y:235.5},0).wait(1).to({scaleX:4.7999,scaleY:4.7999,x:406.75,y:236.7},0).wait(1).to({scaleX:4.3733,scaleY:4.3733,x:405.3,y:235.5},0).wait(1).to({scaleX:3.9466,scaleY:3.9466,x:403.9,y:234.25},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.0933,scaleY:3.0933,x:400.95,y:231.85},0).wait(1).to({scaleX:2.6666,scaleY:2.6666,x:399.55,y:230.65},0).wait(5).to({regX:122,regY:13.6,scaleX:2.8799,scaleY:2.8799,x:390.5,y:223.2},0).wait(1).to({regX:125.4,regY:16.4,scaleX:3.0933,scaleY:3.0933,x:401,y:231.9},0).wait(1).to({scaleX:3.3066,scaleY:3.3066,x:401.75,y:232.5},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.3492,scaleY:3.3492,x:401.9,y:232.6},0).wait(1).to({scaleX:3.1786,scaleY:3.1786,x:401.25,y:232.15},0).wait(1).to({scaleX:3.0079,scaleY:3.0079,x:400.7,y:231.65},0).wait(1).to({scaleX:2.8373,scaleY:2.8373,x:400.15,y:231.15},0).wait(1).to({scaleX:2.6666,scaleY:2.6666,x:399.55,y:230.65},0).wait(1).to({scaleX:3.0933,scaleY:3.0933,x:401,y:231.9},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.9466,scaleY:3.9466,x:403.9,y:234.25},0).wait(1).to({scaleX:4.3733,scaleY:4.3733,x:405.3,y:235.5},0).wait(1).to({scaleX:4.7999,scaleY:4.7999,x:406.75,y:236.7},0).wait(1).to({scaleX:4.3733,scaleY:4.3733,x:405.3,y:235.5},0).wait(1).to({scaleX:3.9466,scaleY:3.9466,x:403.9,y:234.25},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.0933,scaleY:3.0933,x:401,y:231.9},0).wait(1).to({scaleX:2.6666,scaleY:2.6666,x:399.55,y:230.65},0).wait(4).to({regX:122,regY:13.6,scaleX:2.8799,scaleY:2.8799,x:390.5,y:223.2},0).wait(1).to({regX:125.4,regY:16.4,scaleX:3.0933,scaleY:3.0933,x:401,y:231.9},0).wait(1).to({scaleX:3.3066,scaleY:3.3066,x:401.75,y:232.5},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.3492,scaleY:3.3492,x:401.9,y:232.6},0).wait(1).to({scaleX:3.1786,scaleY:3.1786,x:401.25,y:232.15},0).wait(1).to({scaleX:3.0079,scaleY:3.0079,x:400.7,y:231.65},0).wait(1).to({scaleX:2.8373,scaleY:2.8373,x:400.15,y:231.15},0).wait(1).to({scaleX:2.6666,scaleY:2.6666,x:399.55,y:230.65},0).wait(1).to({scaleX:3.0933,scaleY:3.0933,x:401,y:231.9},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.9466,scaleY:3.9466,x:403.9,y:234.25},0).wait(1).to({scaleX:4.3733,scaleY:4.3733,x:405.3,y:235.5},0).wait(1).to({scaleX:4.7999,scaleY:4.7999,x:406.75,y:236.7},0).wait(1).to({scaleX:4.3733,scaleY:4.3733,x:405.3,y:235.5},0).wait(1).to({scaleX:3.9466,scaleY:3.9466,x:403.9,y:234.25},0).wait(1).to({scaleX:3.5199,scaleY:3.5199,x:402.45,y:233.1},0).wait(1).to({scaleX:3.0933,scaleY:3.0933,x:401,y:231.9},0).wait(1).to({scaleX:2.6666,scaleY:2.6666,x:399.55,y:230.65},0).wait(275));

	// Logo
	this.instance_4 = new lib.StPeterMain();
	this.instance_4.setTransform(320,13,0.1752,0.1752);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(451));

	// Hearse
	this.instance_5 = new lib.Hearse("synched",0);
	this.instance_5.setTransform(-575.95,405.15,2.6667,2.6667,0,0,0,254,139.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({regX:255.4,regY:139,x:-500.8,y:404.6,startPosition:1},0).wait(1).to({x:-434.65,y:404.65,startPosition:2},0).wait(1).to({x:-373.35,y:404.7,startPosition:3},0).wait(1).to({x:-316.6,startPosition:4},0).wait(1).to({x:-264.15,y:404.75,startPosition:5},0).wait(1).to({x:-215.6,y:404.8,startPosition:6},0).wait(1).to({x:-170.75,startPosition:7},0).wait(1).to({x:-129.3,y:404.85,startPosition:8},0).wait(1).to({x:-91,y:404.9,startPosition:9},0).wait(1).to({x:-55.55,startPosition:10},0).wait(1).to({x:-22.7,y:404.95,startPosition:11},0).wait(1).to({x:7.7,y:405,startPosition:12},0).wait(1).to({x:35.95,startPosition:13},0).wait(1).to({x:62.25,y:405.05,startPosition:14},0).wait(1).to({x:86.8,y:405.1,startPosition:15},0).wait(1).to({x:109.75,startPosition:16},0).wait(1).to({x:131.3,y:405.15,startPosition:17},0).wait(1).to({x:151.65,y:405.2,startPosition:18},0).wait(1).to({x:170.95,y:405.25,startPosition:19},0).wait(1).to({x:189.3,startPosition:20},0).wait(1).to({x:206.9,y:405.3,startPosition:21},0).wait(1).to({x:223.85,y:405.35,startPosition:22},0).wait(1).to({x:240.2,startPosition:23},0).wait(1).to({x:256.15,y:405.4,startPosition:24},0).wait(1).to({x:271.75,y:405.45,startPosition:25},0).wait(1).to({x:287.1,startPosition:26},0).wait(1).to({x:302.2,y:405.5,startPosition:27},0).wait(1).to({x:317.2,y:405.55,startPosition:28},0).wait(1).to({x:332.1,startPosition:29},0).wait(1).to({x:346.95,y:405.6,startPosition:30},0).wait(1).to({x:361.75,y:405.65,startPosition:31},0).wait(1).to({x:376.6,startPosition:32},0).wait(1).to({x:391.45,y:405.7,startPosition:33},0).wait(1).to({x:406.3,y:405.75,startPosition:34},0).wait(1).to({x:421.15,y:405.8,startPosition:35},0).wait(1).to({x:436,startPosition:36},0).wait(1).to({x:451,y:405.85,startPosition:37},0).wait(1).to({x:466.15,y:405.9,startPosition:38},0).wait(1).to({x:481.45,startPosition:39},0).wait(1).to({x:497.05,y:405.95,startPosition:40},0).wait(1).to({x:513,y:406,startPosition:41},0).wait(1).to({x:529.4,startPosition:42},0).wait(1).to({x:546.3,y:406.05,startPosition:43},0).wait(1).to({x:563.9,y:406.1,startPosition:44},0).wait(1).to({x:582.25,startPosition:45},0).wait(1).to({x:601.55,y:406.15,startPosition:46},0).wait(1).to({x:621.9,y:406.2,startPosition:47},0).wait(1).to({x:643.5,startPosition:48},0).wait(1).to({x:666.45,y:406.25,startPosition:49},0).wait(1).to({x:690.9,y:406.3,startPosition:50},0).wait(1).to({x:717.2,y:406.35,startPosition:51},0).wait(1).to({x:745.45,startPosition:52},0).wait(1).to({x:775.9,y:406.4,startPosition:53},0).wait(1).to({x:808.7,y:406.45,startPosition:54},0).wait(1).to({x:844.2,startPosition:55},0).wait(1).to({x:882.5,y:406.5,startPosition:56},0).wait(1).to({x:923.95,y:406.55,startPosition:57},0).wait(1).to({x:968.8,startPosition:58},0).wait(1).to({x:1017.3,y:406.6,startPosition:59},0).wait(1).to({x:1069.75,y:406.65,startPosition:60},0).wait(1).to({x:1126.5,startPosition:61},0).wait(1).to({x:1187.8,y:406.7,startPosition:62},0).wait(1).to({x:1254,y:406.75,startPosition:63},0).wait(1).to({x:1325.4,startPosition:64},0).to({_off:true},1).wait(386));

	// CasketLayer
	this.instance_6 = new lib.CasketFront("synched",0);
	this.instance_6.setTransform(-1427.85,472.8,2.6667,2.6667,0,0,0,210.1,114.2);

	
	var _tweenStr_0 = cjs.Tween.get(this.instance_6).wait(1).to({regX:217,regY:114.9,scaleX:2.6742,scaleY:2.6742,x:-1361.9,y:473.1,startPosition:1},0).wait(1).to({scaleX:2.6817,scaleY:2.6817,x:-1314.4,y:471.65,startPosition:2},0).wait(1).to({scaleX:2.6892,scaleY:2.6892,x:-1267.1,y:470.15,startPosition:3},0).wait(1).to({scaleX:2.6967,scaleY:2.6967,x:-1219.7,y:468.6,startPosition:4},0).wait(1).to({scaleX:2.7042,scaleY:2.7042,x:-1172.5,y:467.1,startPosition:5},0).wait(1).to({scaleX:2.7117,scaleY:2.7117,x:-1125.35,y:465.65,startPosition:6},0).wait(1).to({scaleX:2.7193,scaleY:2.7193,x:-1078.2,y:464.15,startPosition:7},0).wait(1).to({scaleX:2.7268,scaleY:2.7268,x:-1031.2,y:462.6,startPosition:8},0).wait(1).to({scaleX:2.7343,scaleY:2.7343,x:-984.25,y:461.1,startPosition:9},0).wait(1).to({scaleX:2.7418,scaleY:2.7418,x:-937.35,y:459.65,startPosition:10},0).wait(1).to({scaleX:2.7493,scaleY:2.7493,x:-890.5,y:458.15,startPosition:11},0).wait(1).to({scaleX:2.7568,scaleY:2.7568,x:-843.75,y:456.6,startPosition:12},0).wait(1).to({scaleX:2.7643,scaleY:2.7643,x:-797.1,y:455.1,startPosition:13},0).wait(1).to({scaleX:2.7719,scaleY:2.7719,x:-750.5,y:453.65,startPosition:14},0).wait(1).to({scaleX:2.7794,scaleY:2.7794,x:-703.95,y:452.1,startPosition:15},0).wait(1).to({scaleX:2.7869,scaleY:2.7869,x:-657.5,y:450.6,startPosition:16},0).wait(1).to({scaleX:2.7944,scaleY:2.7944,x:-611.05,y:449.15,startPosition:17},0).wait(1).to({scaleX:2.8019,scaleY:2.8019,x:-564.75,y:447.65,startPosition:18},0).wait(1).to({scaleX:2.8094,scaleY:2.8094,x:-518.5,y:446.1,startPosition:19},0).wait(1).to({scaleX:2.8169,scaleY:2.8169,x:-472.35,y:444.6,startPosition:20},0).wait(1).to({scaleX:2.8245,scaleY:2.8245,x:-426.2,y:443.15,startPosition:21},0).wait(1).to({scaleX:2.832,scaleY:2.832,x:-380.15,y:441.65,startPosition:22},0).wait(1).to({scaleX:2.8395,scaleY:2.8395,x:-334.2,y:440.1,startPosition:23},0).wait(1).to({scaleX:2.847,scaleY:2.847,x:-288.3,y:438.6,startPosition:24},0).wait(1).to({scaleX:2.8545,scaleY:2.8545,x:-242.45,y:437.15,startPosition:25},0).wait(1).to({scaleX:2.862,scaleY:2.862,x:-196.7,y:435.6,startPosition:26},0).wait(1).to({scaleX:2.8695,scaleY:2.8695,x:-150.95,y:434.1,startPosition:27},0).wait(1).to({scaleX:2.877,scaleY:2.877,x:-105.4,y:432.6,startPosition:28},0).wait(1).to({scaleX:2.8846,scaleY:2.8846,x:-59.8,y:431.15,startPosition:29},0).wait(1).to({scaleX:2.8921,scaleY:2.8921,x:-14.35,y:429.6,startPosition:30},0).wait(1).to({scaleX:2.8996,scaleY:2.8996,x:31.05,y:428.1,startPosition:31},0).wait(1).to({scaleX:2.9071,scaleY:2.9071,x:76.4,y:426.6,startPosition:32},0).wait(1).to({scaleX:2.9146,scaleY:2.9146,x:121.65,y:425.15,startPosition:33},0).wait(1).to({scaleX:2.9221,scaleY:2.9221,x:137.35,y:423.6,startPosition:34},0).wait(1).to({scaleX:2.9296,scaleY:2.9296,x:123.45,y:422.1,startPosition:35},0).wait(1).to({scaleX:2.9372,scaleY:2.9372,x:132.7,y:420.65,startPosition:36},0).wait(1).to({scaleX:2.9447,scaleY:2.9447,x:178,y:419.1,startPosition:37},0).wait(1).to({scaleX:2.9522,scaleY:2.9522,x:223.1,y:417.6,startPosition:38},0).wait(1).to({scaleX:2.9597,scaleY:2.9597,x:242.55,y:416.1,startPosition:39},0).wait(1).to({scaleX:2.9672,scaleY:2.9672,x:242.65,y:414.65,startPosition:40},0).wait(1).to({scaleX:2.9747,scaleY:2.9747,y:413.1,startPosition:41},0).wait(1).to({scaleX:2.9822,scaleY:2.9822,x:242.75,y:411.6,startPosition:42},0).wait(1).to({scaleX:2.9898,scaleY:2.9898,y:410.1,startPosition:43},0).wait(1).to({scaleX:2.9973,scaleY:2.9973,x:242.85,y:408.65,startPosition:44},0).wait(1).to({scaleX:3.0048,scaleY:3.0048,x:242.9,y:407.1,startPosition:45},0).wait(1).to({scaleX:3.0123,scaleY:3.0123,y:405.6,startPosition:46},0).wait(1).to({scaleX:3.0198,scaleY:3.0198,x:243,y:404.15,startPosition:47},0).wait(1).to({scaleX:3.0273,scaleY:3.0273,x:243.05,y:402.6,startPosition:48},0).wait(1).to({scaleX:3.0348,scaleY:3.0348,x:243.1,y:401.1,startPosition:49},0).wait(1).to({scaleX:3.0014,scaleY:3.0269,x:242.85,y:409.6,startPosition:50},0).wait(1).to({scaleX:2.968,scaleY:3.0189,x:242.6,y:418.05,startPosition:51},0).wait(1).to({scaleX:2.9346,scaleY:3.0109,x:242.4,y:426.55,startPosition:52},0).wait(1).to({scaleX:2.9235,scaleY:2.9807,rotation:-1.0601,y:438.2,startPosition:53},0).wait(1).to({scaleX:2.9124,scaleY:2.9505,rotation:-2.1202,x:242.3,y:449.85,startPosition:54},0).wait(1).to({scaleX:2.9012,scaleY:2.9203,rotation:-3.1802,x:242.25,y:461.6,startPosition:55},0).wait(1).to({scaleX:2.8901,scaleY:2.8901,rotation:-4.2403,x:242.15,y:473.3,startPosition:56},0).wait(1).to({scaleX:2.8939,scaleY:2.8939,rotation:-4.3024,x:242.2,y:472.3,startPosition:57},0).wait(1).to({scaleX:2.8978,scaleY:2.8978,rotation:-4.3646,x:242.25,y:471.35,startPosition:58},0).wait(1).to({scaleX:2.9016,scaleY:2.9016,rotation:-4.4267,y:470.5,startPosition:59},0).wait(1).to({scaleX:2.9055,scaleY:2.9055,rotation:-4.4889,x:242.3,y:469.75,startPosition:60},0).wait(1).to({scaleX:2.9062,scaleY:2.9062,rotation:-3.1526,y:475.75,startPosition:61},0).wait(1).to({scaleX:2.9068,scaleY:2.9068,rotation:-1.8163,x:242.25,y:481.75,startPosition:62},0).wait(1).to({scaleX:2.9075,scaleY:2.9075,rotation:-0.48,y:487.75,startPosition:63},0).wait(1).to({scaleX:2.9103,scaleY:2.9103,rotation:0.3372,y:483.8,startPosition:64},0).wait(1).to({scaleX:2.913,scaleY:2.913,rotation:1.1544,x:242.2,y:479.9,startPosition:65},0).wait(1).to({scaleX:2.9158,scaleY:2.9158,rotation:1.9716,x:242.25,y:475.4,startPosition:66},0).wait(1).to({scaleX:2.9303,scaleY:2.9303,rotation:0.6011,x:242.3,y:476.6,startPosition:67},0).wait(1).to({scaleX:2.9447,scaleY:2.9447,rotation:-0.7693,x:242.5,y:477.85,startPosition:68},0).wait(1).to({rotation:-0.7693,startPosition:69},0).wait(1).to({startPosition:70},0).wait(1).to({startPosition:71},0).wait(1).to({startPosition:72},0).wait(1).to({startPosition:73},0).wait(1).to({startPosition:74},0).wait(1).to({startPosition:75},0).wait(1).to({startPosition:76},0).wait(1).to({startPosition:77},0).wait(1).to({startPosition:78},0).wait(1).to({startPosition:79},0).wait(1).to({startPosition:80},0).wait(1).to({startPosition:81},0).wait(1).to({startPosition:82},0).wait(1).to({startPosition:83},0).wait(1).to({startPosition:84},0).wait(1).to({startPosition:85},0).wait(1).to({startPosition:86},0).wait(1).to({startPosition:87},0).wait(1).to({startPosition:88},0).wait(1).to({startPosition:89},0).wait(1).to({startPosition:90},0).wait(1).to({startPosition:91},0).wait(1).to({startPosition:92},0).wait(1).to({startPosition:93},0).wait(1).to({startPosition:94},0).wait(1).to({startPosition:95},0).wait(1).to({startPosition:96},0).wait(1).to({startPosition:97},0).wait(1).to({startPosition:98},0).wait(1).to({startPosition:99},0).wait(1).to({startPosition:100},0).wait(1).to({startPosition:101},0).wait(1).to({startPosition:102},0).wait(1).to({startPosition:103},0).wait(1).to({startPosition:104},0).wait(1).to({startPosition:105},0).wait(1).to({startPosition:106},0).wait(1).to({startPosition:107},0).wait(1).to({startPosition:108},0).wait(1).to({startPosition:109},0).wait(1).to({startPosition:110},0).wait(1).to({startPosition:111},0).wait(1).to({startPosition:112},0).wait(1).to({startPosition:113},0).wait(1).to({startPosition:114},0).wait(1).to({startPosition:115},0).wait(1).to({startPosition:116},0).wait(1).to({startPosition:117},0).wait(1).to({startPosition:118},0).wait(1).to({startPosition:119},0).wait(1).to({startPosition:120},0).wait(1).to({startPosition:121},0).wait(1).to({startPosition:122},0).wait(1).to({startPosition:123},0).wait(1).to({startPosition:124},0).wait(1).to({startPosition:125},0).wait(1).to({startPosition:126},0).wait(1).to({startPosition:127},0).wait(1).to({startPosition:128},0).wait(1).to({startPosition:129},0).wait(1).to({startPosition:130},0).wait(1).to({startPosition:131},0).wait(1).to({startPosition:132},0).wait(1).to({startPosition:133},0).wait(1).to({startPosition:134},0).wait(1).to({startPosition:135},0).wait(1).to({startPosition:136},0).wait(1).to({startPosition:137},0).wait(1).to({startPosition:138},0).wait(1).to({startPosition:139},0).wait(1).to({startPosition:140},0).wait(1).to({startPosition:141},0).wait(1).to({startPosition:142},0).wait(1).to({startPosition:143},0).wait(1).to({startPosition:144},0).wait(1).to({startPosition:145},0).wait(1).to({startPosition:146},0).wait(1).to({startPosition:147},0).wait(1).to({startPosition:148},0).wait(1).to({startPosition:149},0).wait(1).to({startPosition:150},0).wait(1).to({startPosition:151},0).wait(1).to({startPosition:152},0).wait(1).to({startPosition:153},0).wait(1).to({startPosition:154},0).wait(1).to({startPosition:155},0).wait(1).to({startPosition:156},0).wait(1).to({startPosition:157},0).wait(1).to({startPosition:158},0).wait(1).to({startPosition:159},0).wait(1).to({startPosition:160},0).wait(1).to({startPosition:161},0).wait(1).to({startPosition:162},0).wait(1).to({startPosition:163},0).wait(1).to({startPosition:164},0).wait(1).to({startPosition:165},0).wait(1).to({startPosition:166},0).wait(1).to({startPosition:167},0).wait(1).to({startPosition:168},0).wait(1).to({startPosition:169},0).wait(1).to({startPosition:170},0).wait(1).to({startPosition:171},0).wait(1).to({startPosition:172},0).wait(1).to({startPosition:173},0).wait(1).to({startPosition:174},0).wait(1).to({startPosition:175},0).wait(1).to({startPosition:176},0).wait(1).to({startPosition:177},0).wait(1).to({startPosition:178},0).wait(1).to({startPosition:179},0).wait(1).to({startPosition:180},0).wait(1).to({startPosition:181},0).wait(1).to({startPosition:182},0).wait(1).to({startPosition:183},0).wait(1).to({startPosition:184},0).wait(1).to({startPosition:185},0).wait(1).to({startPosition:186},0).wait(1).to({startPosition:187},0).wait(1).to({startPosition:188},0).wait(1).to({startPosition:189},0).wait(1).to({startPosition:190},0).wait(1).to({startPosition:191},0).wait(1).to({startPosition:192},0).wait(1).to({startPosition:193},0).wait(1).to({startPosition:194},0).wait(1).to({startPosition:195},0).wait(1).to({startPosition:196},0).wait(1).to({startPosition:197},0).wait(1).to({startPosition:198},0).wait(1).to({startPosition:199},0).wait(1).to({startPosition:200},0).wait(1).to({startPosition:201},0).wait(1).to({startPosition:202},0).wait(1).to({startPosition:203},0).wait(1).to({startPosition:204},0).wait(1).to({startPosition:205},0).wait(1).to({startPosition:206},0).wait(1).to({startPosition:207},0).wait(1).to({startPosition:208},0).wait(1).to({startPosition:209},0).wait(1).to({startPosition:210},0).wait(1).to({startPosition:211},0).wait(1).to({startPosition:212},0).wait(1).to({startPosition:213},0).wait(1).to({startPosition:214},0).wait(1).to({startPosition:215},0).wait(1).to({startPosition:216},0).wait(1).to({startPosition:217},0).wait(1).to({startPosition:218},0).wait(1).to({startPosition:219},0).wait(1).to({startPosition:220},0).wait(1).to({startPosition:221},0).wait(1).to({startPosition:222},0).wait(1).to({startPosition:223},0).wait(1).to({startPosition:224},0).wait(1).to({startPosition:225},0).wait(1).to({startPosition:226},0).wait(1).to({startPosition:227},0).wait(1).to({startPosition:228},0).wait(1).to({startPosition:229},0).wait(1).to({startPosition:230},0).wait(1).to({startPosition:231},0).wait(1).to({startPosition:232},0).wait(1).to({startPosition:233},0).wait(1).to({startPosition:234},0).wait(1).to({startPosition:235},0).wait(1).to({startPosition:236},0).wait(1).to({startPosition:237},0).wait(1).to({startPosition:238},0).wait(1).to({startPosition:239},0).wait(1).to({startPosition:240},0).wait(1).to({startPosition:241},0).wait(1).to({startPosition:242},0).wait(1).to({startPosition:243},0).wait(1).to({startPosition:244},0).wait(1).to({startPosition:245},0).wait(1).to({startPosition:246},0).wait(1).to({startPosition:247},0).wait(1).to({startPosition:248},0).wait(1).to({startPosition:249},0).wait(1).to({startPosition:250},0).wait(1).to({startPosition:251},0).wait(1).to({startPosition:252},0).wait(1).to({startPosition:253},0).wait(1).to({startPosition:254},0).wait(1).to({startPosition:255},0).wait(1).to({startPosition:256},0).wait(1).to({startPosition:257},0).wait(1).to({startPosition:258},0).wait(1).to({startPosition:259},0).wait(1).to({startPosition:260},0).wait(1).to({startPosition:261},0).wait(1).to({startPosition:262},0).wait(1).to({startPosition:263},0).wait(1).to({startPosition:264},0).wait(1).to({startPosition:265},0).wait(1).to({startPosition:266},0).wait(1).to({startPosition:267},0).wait(1).to({startPosition:268},0).wait(1).to({startPosition:269},0).wait(1).to({startPosition:270},0).wait(1).to({startPosition:271},0).wait(1).to({startPosition:272},0).wait(1).to({startPosition:273},0).wait(1).to({startPosition:274},0).wait(1).to({startPosition:275},0).wait(1).to({startPosition:276},0).wait(1).to({startPosition:277},0).wait(1).to({startPosition:278},0).wait(1).to({startPosition:279},0).wait(1).to({startPosition:280},0).wait(1).to({startPosition:281},0).wait(1).to({startPosition:282},0).wait(1).to({startPosition:283},0).wait(1).to({startPosition:284},0).wait(1).to({startPosition:285},0).wait(1).to({startPosition:286},0).wait(1).to({startPosition:287},0).wait(1).to({startPosition:288},0).wait(1).to({startPosition:289},0).wait(1).to({startPosition:290},0).wait(1).to({startPosition:291},0).wait(1).to({startPosition:292},0).wait(1).to({startPosition:293},0).wait(1).to({startPosition:294},0).wait(1).to({startPosition:295},0).wait(1).to({startPosition:296},0).wait(1).to({startPosition:297},0).wait(1).to({startPosition:298},0).wait(1).to({startPosition:299},0).wait(1).to({startPosition:300},0).wait(1).to({startPosition:301},0).wait(1).to({startPosition:302},0).wait(1).to({startPosition:303},0).wait(1).to({startPosition:304},0).wait(1).to({startPosition:305},0).wait(1).to({startPosition:306},0).wait(1).to({startPosition:307},0).wait(1).to({startPosition:308},0).wait(1).to({startPosition:309},0).wait(1).to({startPosition:310},0).wait(1).to({startPosition:311},0).wait(1).to({startPosition:312},0).wait(1).to({startPosition:313},0).wait(1).to({startPosition:314},0).wait(1).to({startPosition:315},0).wait(1).to({startPosition:316},0).wait(1).to({startPosition:317},0).wait(1).to({startPosition:318},0).wait(1).to({startPosition:319},0).wait(1).to({startPosition:320},0).wait(1).to({startPosition:321},0).wait(1).to({startPosition:322},0).wait(1).to({startPosition:323},0).wait(1).to({startPosition:324},0).wait(1).to({startPosition:325},0).wait(1).to({startPosition:326},0).wait(1).to({startPosition:327},0).wait(1).to({startPosition:328},0).wait(1).to({startPosition:329},0).wait(1).to({startPosition:330},0).wait(1).to({startPosition:331},0).wait(1).to({startPosition:332},0).wait(1).to({startPosition:333},0).wait(1).to({startPosition:334},0).wait(1).to({startPosition:335},0).wait(1).to({startPosition:336},0).wait(1).to({startPosition:337},0).wait(1).to({startPosition:338},0).wait(1).to({startPosition:339},0).wait(1).to({startPosition:340},0).wait(1).to({startPosition:341},0).wait(1).to({startPosition:342},0).wait(1).to({startPosition:343},0).wait(1).to({startPosition:344},0).wait(1).to({startPosition:345},0).wait(1).to({startPosition:346},0).wait(1).to({startPosition:347},0).wait(1).to({startPosition:348},0).wait(1).to({startPosition:349},0).wait(1).to({startPosition:350},0).wait(1).to({startPosition:351},0).wait(1).to({startPosition:352},0).wait(1).to({startPosition:353},0).wait(1).to({startPosition:354},0).wait(1).to({startPosition:355},0).wait(1).to({startPosition:356},0).wait(1).to({startPosition:357},0).wait(1).to({startPosition:358},0).wait(1).to({startPosition:359},0).wait(1).to({startPosition:360},0).wait(1).to({startPosition:361},0).wait(1).to({startPosition:362},0).wait(1).to({startPosition:363},0).wait(1).to({startPosition:364},0).wait(1).to({startPosition:365},0).wait(1).to({startPosition:366},0).wait(1).to({startPosition:367},0).wait(1).to({startPosition:368},0).wait(1).to({startPosition:369},0).wait(1).to({startPosition:370},0).wait(1).to({startPosition:371},0).wait(1).to({startPosition:372},0).wait(1).to({startPosition:373},0).wait(1).to({startPosition:374},0).wait(1).to({startPosition:375},0).wait(1).to({startPosition:376},0).wait(1).to({startPosition:377},0).wait(1).to({startPosition:378},0).wait(1).to({startPosition:379},0).wait(1).to({startPosition:380},0).wait(1).to({startPosition:381},0).wait(1).to({startPosition:382},0).wait(1).to({startPosition:383},0).wait(1).to({startPosition:384},0).wait(1).to({startPosition:385},0).wait(1).to({startPosition:386},0).wait(1).to({startPosition:387},0).wait(1).to({startPosition:388},0).wait(1).to({startPosition:389},0).wait(1).to({startPosition:390},0).wait(1).to({startPosition:391},0).wait(1).to({startPosition:392},0).wait(1).to({startPosition:393},0).wait(1).to({startPosition:394},0).wait(1).to({startPosition:395},0).wait(1).to({startPosition:396},0).wait(1).to({startPosition:397},0).wait(1).to({startPosition:398},0).wait(1);
	this.timeline.addTween(_tweenStr_0.to({startPosition:399},0).wait(1).to({startPosition:400},0).wait(1).to({startPosition:401},0).wait(1).to({startPosition:402},0).wait(1).to({startPosition:403},0).wait(1).to({startPosition:404},0).wait(1).to({startPosition:405},0).wait(1).to({startPosition:406},0).wait(1).to({startPosition:407},0).wait(1).to({startPosition:408},0).wait(1).to({startPosition:409},0).wait(1).to({startPosition:410},0).wait(1).to({startPosition:411},0).wait(1).to({startPosition:412},0).wait(1).to({startPosition:413},0).wait(1).to({startPosition:414},0).wait(1).to({startPosition:415},0).wait(1).to({startPosition:416},0).wait(1).to({startPosition:417},0).wait(1).to({startPosition:418},0).wait(1).to({startPosition:419},0).wait(1).to({startPosition:420},0).wait(1).to({startPosition:421},0).wait(1).to({startPosition:422},0).wait(1).to({startPosition:423},0).wait(1).to({startPosition:424},0).wait(1).to({startPosition:425},0).wait(1).to({startPosition:426},0).wait(1).to({startPosition:427},0).wait(1).to({startPosition:428},0).wait(1).to({startPosition:429},0).wait(1).to({startPosition:430},0).wait(1).to({startPosition:431},0).wait(1).to({startPosition:432},0).wait(1).to({startPosition:433},0).wait(1).to({startPosition:434},0).wait(1).to({startPosition:435},0).wait(1).to({startPosition:436},0).wait(1).to({startPosition:437},0).wait(1).to({startPosition:438},0).wait(1).to({startPosition:439},0).wait(1).to({startPosition:440},0).wait(1).to({startPosition:441},0).wait(1).to({startPosition:442},0).wait(1).to({startPosition:443},0).wait(1).to({startPosition:444},0).wait(1).to({startPosition:445},0).wait(1).to({startPosition:446},0).wait(1).to({startPosition:447},0).wait(1).to({startPosition:448},0).wait(1).to({startPosition:449},0).wait(1).to({regX:209.7,regY:114.8,scaleX:2.521,scaleY:2.521,rotation:-0.7685,x:241.7,y:485.15,startPosition:0},0).wait(1));

	// Ground
	this.instance_7 = new lib.Ground("synched",0);
	this.instance_7.setTransform(414.15,407.75,0.4679,0.4132,0,0,0,1092.6,626.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(451));

	// MainBG
	this.instance_8 = new lib.GreenWhiteWatercolorMemorialYourStory();
	this.instance_8.setTransform(-48,566.35,0.5244,0.4594,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(450).to({x:-43,y:563.35},0).wait(1));

	// SolidBG
	this.instance_9 = new lib.BackdropColor();
	this.instance_9.setTransform(-45,0,0.4015,0.526);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(451));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-2154.8,297,4161.4,553.4);
// library properties:
lib.properties = {
	id: 'C5F1CAAE99FCFB468D987EBB05CD91DC',
	width: 800,
	height: 600,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/CachedBmp_2.png", id:"CachedBmp_2"},
		{src:"images/BackdropColor.png", id:"BackdropColor"},
		{src:"images/GROUND.png", id:"GROUND"},
		{src:"images/StPeter_WebBanner_atlas_1.png", id:"StPeter_WebBanner_atlas_1"},
		{src:"images/StPeter_WebBanner_atlas_2.png", id:"StPeter_WebBanner_atlas_2"},
		{src:"images/StPeter_WebBanner_atlas_3.png", id:"StPeter_WebBanner_atlas_3"},
		{src:"images/StPeter_WebBanner_atlas_4.png", id:"StPeter_WebBanner_atlas_4"},
		{src:"images/StPeter_WebBanner_atlas_5.png", id:"StPeter_WebBanner_atlas_5"},
		{src:"images/StPeter_WebBanner_atlas_6.png", id:"StPeter_WebBanner_atlas_6"},
		{src:"images/StPeter_WebBanner_atlas_7.png", id:"StPeter_WebBanner_atlas_7"},
		{src:"images/StPeter_WebBanner_atlas_8.png", id:"StPeter_WebBanner_atlas_8"},
		{src:"images/StPeter_WebBanner_atlas_9.png", id:"StPeter_WebBanner_atlas_9"},
		{src:"images/StPeter_WebBanner_atlas_10.png", id:"StPeter_WebBanner_atlas_10"},
		{src:"images/StPeter_WebBanner_atlas_11.png", id:"StPeter_WebBanner_atlas_11"}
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
an.compositions['C5F1CAAE99FCFB468D987EBB05CD91DC'] = {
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