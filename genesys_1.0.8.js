/*---------------------------------------------------------------------------------------------------------------------
* LEGAL NOTICE 			   	: This library or document was created for the Acces and Control to web pages.
* AUTHOR					: Hugo Efrain Euan Catzin
* DATE		  			   	: 14 / 11 / 2021
* JAVA SCRIPT DOCUMENT NAME : genesys_1.0.7.js
* BUILD				   	   	: v 1.0.7
* NOTES					   	: LAST VERSION DON'T REQUIRED JQUERY LIBRARY
									ORIGINAL SOURCE
							 
							"Code Copilot | Yearning For Perfection"
----------------------------------------------------------------------------------------------------------------------*/

(function (window, undefined) {
	var document = window.document; // uso correcto de document
	var _root = {};

	// auxiliares para los métodos de tipo (type, isNaN, isPlainObject y extend profundo)
	var class2type = {},
		toString = class2type.toString,
		hasOwn = class2type.hasOwnProperty,
		rdigit = /\d/;
	"Boolean Number String Function Array Date RegExp Object Error".split(" ").forEach(function (name) {
		class2type["[object " + name + "]"] = name.toLowerCase();
	});

	// asigna un estilo a un elemento. Acepta propiedades en camelCase ('backgroundColor'),
	// en kebab-case ('background-color') y variables CSS ('--mi-variable')
	_root.setStyle = function (element, name, value) {
		if (name.indexOf('--') === 0) {
			element.style.setProperty(name, value);
		} else {
			element.style[name] = value;
		}
	};

	// normaliza this.context (Element único, NodeList o null/undefined) a un arreglo de elementos
	_root.getElements = function (ctx) {
		if (!ctx) {
			return [];
		}
		if (ctx.nodeType) {
			return [ctx];
		}
		if (typeof ctx.length === 'number') {
			return Array.prototype.slice.call(ctx);
		}
		return [];
	};

	var genesys = (function () {

		var genesys = function (selector) {
			// creamos un nuevo objeto genesys
			return new genesys.fn.init(selector);
		},
			// usamos requestAnimationFrame nativo; si no existe, usamos un respaldo basado en setTimeout
			requestAnimationFrame = window.requestAnimationFrame || window.webkitRequestAnimationFrame ||
				function (callback) {
					return window.setTimeout(function () {
						callback(Date.now());
					}, 16);
				};

		// igualamos el contexto requestAnimationFrame y su cancelación
		window.requestAnimationFrame = requestAnimationFrame;
		window.cancelAnimationFrame = window.cancelAnimationFrame || window.webkitCancelAnimationFrame ||
			function (id) {
				window.clearTimeout(id);
			};

		genesys.fn = genesys.prototype = {
			init: function (selector) {
				// verificamos si existe un selector
				if ((selector !== undefined) && (selector !== null)) {
					// validamos si el tipo de selector es un string
					if (typeof selector == "string") {
						// verificamos que el selector sea válido
						// _root.validateSelector = selector.substring( 0, selector.length - 1 );
						_root.validateSelector = selector.substring(0, selector.length);
						if (_root.validateSelector.length > 0) {
							this.context = document.querySelectorAll(selector);
							if (this.context.length > 0) {
								if (this.context.length === 1) {
									this.context = this.context[0];
								}
							}
						} else {
							genesysExeption("002"); // el selector no es valido para _$()
						}
					} else if (selector.nodeType) { // si el selector es nodeType
						this.context = selector;
					}
				} else {
					genesysExeption("001"); // no existe un selector para _$();
				}

				// return genesys.fn.clone(genesys);
				return this;
			}
		};

		genesys.fn.init.prototype = genesys.fn;

		genesys.extend = genesys.fn.extend = function () {
			var options, name, src, copy, copyIsArray, clone,
				target = arguments[0] || {},
				i = 1,
				length = arguments.length,
				deep = false;

			// console.log(target)

			// Handle a deep copy situation
			if (typeof target === "boolean") {
				deep = target;
				target = arguments[1] || {};
				// skip the boolean and the target
				i = 2;
			}

			// Handle case when target is a string or something (possible in deep copy)
			if (typeof target !== "object" && !genesys.isFunction(target)) {
				target = {};
			}

			// extend genesys itself if only one argument is passed
			if (length === i) {
				target = this;
				--i;
			}

			for (; i < length; i++) {
				// Only deal with non-null/undefined values
				if ((options = arguments[i]) != null) {
					// Extend the base object
					for (name in options) {
						src = target[name];
						copy = options[name];

						// Prevent never-ending loop
						if (target === copy) {
							continue;
						}

						// Recurse if we're merging plain objects or arrays
						if (deep && copy && (genesys.isPlainObject(copy) || (copyIsArray = genesys.isArray(copy)))) {
							if (copyIsArray) {
								copyIsArray = false;
								clone = src && genesys.isArray(src) ? src : [];

							} else {
								clone = src && genesys.isPlainObject(src) ? src : {};
							}

							// Never move original objects, clone them
							target[name] = genesys.extend(deep, clone, copy);

							// Don't bring in undefined values
						} else if (copy !== undefined) {
							target[name] = copy;
						}
					}
				}
			}

			// Return the modified object
			return target;
		}

		return genesys;
	})();

	// genesys credentials
	genesys.build = {
		title: '..:: G E N E S Y S ::..',
		name: 'genesys.js',
		version: '1.0.7',
		author: 'Code Copilot'
	}

	// 
	genesys.extend({
		screen: function () {
			var screen, sizeWindow;
			if (typeof window.innerWidth != 'undefined') {
				sizeWindow = [window.innerWidth, window.innerHeight];
			} else if (typeof document.documentElement != 'undefined' &&
				typeof document.documentElement.clientWidth != 'undefined' &&
				document.documentElement.clientWidth != 0) {

				sizeWindow = [document.documentElement.clientWidth, document.documentElement.clientHeight];

			} else {
				sizeWindow = [document.getElementsByTagName('body')[0].clientWidth, document.getElementsByTagName('body')[0].clientHeight];
			}
			screen = {
				width: sizeWindow[0],
				height: sizeWindow[1]
			}
			return screen;
		},

		device: function (device) {
			var agent = navigator.userAgent;
			var iOS = (/iPad|iPhone|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1));
			var android = (/android/i.test(agent));
			var webOS = (/webOS/i.test(agent));

			if (!device) {
				device = 'device';
			}

			switch (device.toLowerCase()) {
				case 'ios':
					if (iOS) {
						return true;
					} else {
						return false;
					}
					break;
				case 'android':
					if (android) {
						return true;
					} else {
						return false;
					}
					break;
				case 'webos':
					if (webOS) {
						return true;
					} else {
						return false;
					}
					break;
				default:
					if (iOS || android || webOS) {
						return true;
					} else {
						return false;
					}
					break;
			}
		},

		b64: {
			enc: function (str) {
				return window.btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function (match, hex) {
					return String.fromCharCode(parseInt(hex, 16));
				}));
			},

			dec: function (str) {
				return decodeURIComponent(Array.prototype.map.call(window.atob(str), function (c) {
					return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
				}).join(''));
			}
		},

		cssArgs: function (args, val) {
			var name;

			if (_root.cssArgs == undefined) {
				_root.cssArgs = document.querySelector(':root');
			}

			if ((typeof (args) !== 'object') && (val !== undefined)) {
				_root.cssArgs.style.setProperty(args, val);
			} else if ((typeof (args) == 'object') && (args !== null)) {
				// recorremos el objeto directamente (sin convertirlo a texto JSON)
				for (name in args) {
					if (Object.prototype.hasOwnProperty.call(args, name)) {
						_root.cssArgs.style.setProperty(name, args[name]);
					}
				}
			} else {
				var cssComputed = getComputedStyle(_root.cssArgs);
				return cssComputed.getPropertyValue(args);
			}
		}
	});

	// módulos para trabajar con propiedades HTML
	genesys.fn.extend({
		html: function (str) {
			var els = _root.getElements(this.context);
			if (!els.length) {
				return ((str !== undefined) && (str !== null)) ? this : undefined;
			}
			if ((str !== undefined) && (str !== null)) {
				for (var i = 0; i < els.length; i++) {
					els[i].innerHTML = str;
				}
			} else {
				return els[0].innerHTML;
			}
			return this;
		},

		// inserta el contenido (string HTML o nodo) justo ANTES de cada elemento, como hermano anterior.
		// Si hay varios elementos, el contenido se clona para cada uno. Devuelve this.
		before: function (el) {
			var els = _root.getElements(this.context),
				parent, elPar;
			if (!els.length || !el) {
				return this;
			}
			for (var j = 0; j < els.length; j++) {
				parent = els[j].parentNode;
				if (!parent) {
					continue;
				}
				if (typeof el == "string") {
					elPar = document.createElement("div");
					elPar.innerHTML = el;
					for (var i = 0; i < elPar.childNodes.length; i++) {
						if (elPar.childNodes[i].tagName) {
							parent.insertBefore(elPar.childNodes[i].cloneNode(true), els[j]);
						}
					}
				} else if (typeof el == "object" && el.nodeType) {
					parent.insertBefore(j === 0 ? el : el.cloneNode(true), els[j]);
				}
			}
			return this;
		},

		// css('propiedad', 'valor')  -> asigna una propiedad
		// css({ propiedad: 'valor', ... }) -> asigna varias propiedades
		// css('propiedad') -> devuelve el valor de la propiedad
		css: function (options, ref) {
			var name,
				els = _root.getElements(this.context);

			if (!els.length) {
				return (typeof (options) === 'string' && (ref === undefined || ref === null)) ? undefined : this;
			}

			if ((typeof (options) !== 'object') && ((ref !== undefined) && (ref !== null))) {
				for (var i = 0; i < els.length; i++) {
					_root.setStyle(els[i], options, ref);
				}
			} else if ((typeof (options) === 'object') && (options !== null)) {
				// recorremos el objeto directamente (sin convertirlo a texto JSON), así los valores
				// pueden ser números o contener comas y dos puntos: rgb(0, 0, 0), url(http://...)
				for (var j = 0; j < els.length; j++) {
					for (name in options) {
						if (Object.prototype.hasOwnProperty.call(options, name)) {
							_root.setStyle(els[j], name, options[name]);
						}
					}
				}
			} else if (typeof (options) === 'string') {
				if (options.indexOf('--') === 0) {
					return els[0].style.getPropertyValue(options);
				}
				return els[0].style[options];
			}
			return this;
		},

		attr: function (attr, value) {
			var els = _root.getElements(this.context);
			if (!els.length) {
				return (value !== undefined) ? this : undefined;
			}
			if (value !== undefined) {
				for (var i = 0; i < els.length; i++) {
					if (attr == 'value') {
						els[i].value = value;
					} else {
						els[i].setAttribute(attr, value);
					}
				}
			} else {
				if (attr == 'value') {
					return els[0].value;
				} else {
					return els[0].getAttribute(attr);
				}
			}
			return this;
		},

		removeAttr: function (attr) {
			var els = _root.getElements(this.context);
			for (var i = 0; i < els.length; i++) {
				els[i].removeAttribute(attr);
			}
			return this;
		},

		addClass: function (className, callback) {
			var els = _root.getElements(this.context);
			for (var i = 0; i < els.length; i++) {
				if (els[i].classList) {
					els[i].classList.add(className);
				} else if ((' ' + els[i].className + ' ').indexOf(' ' + className + ' ') === -1) {
					if (!els[i].className) {
						els[i].className = className;
					} else {
						els[i].className += ' ' + className;
					}
				}
			}
			if ((callback !== undefined) && (callback !== null) && (genesys.isFunction(callback))) {
				callback();
			}
			return this;
		},

		removeClass: function (className, callback) {
			var els = _root.getElements(this.context);
			for (var i = 0; i < els.length; i++) {
				if (els[i].classList) {
					els[i].classList.remove(className);
				} else if (els[i].className.indexOf(className) > -1) {
					var expression = new RegExp('(\\s|^)' + className + '(\\s|$)');
					els[i].className = els[i].className.replace(expression, ' ').trim();
				}
			}
			if ((callback !== undefined) && (callback !== null) && (genesys.isFunction(callback))) {
				callback();
			}
			return this;
		},

		data: function (options) {
			var els = _root.getElements(this.context);
			for (var i = 0; i < els.length; i++) {
				for (var element in options) {
					genesys.searchFor(els[i], element, options[element]);
				}
			}
			return this;
		}

	});

	genesys.extend({
		searchFor: function (element, search, replace) {
			if (element) {
				// verificamos si el nodo padre contiene hijos
				if (element.childElementCount > 0 && !element.getAttribute('g-name')) {
					// iteramos sobre el numero de hijos
					for (var i = 0; i < element.childNodes.length; i++) {
						// verificamos que es un hijo válido y que no es input
						if ((element.childNodes[i].tagName) && (element.childNodes[i].tagName !== 'INPUT')) {
							// validamos si el nodo tiene hijos
							if (element.childNodes[i].childElementCount > 0) {
								// si tiene hijos buscamos dentro del nodo
								genesys.searchFor(element.childNodes[i], search, replace);
							} else { // si no tiene hijos
								// verificamos si contiene el atributo g-name
								if (element.childNodes[i].getAttribute('g-name')) {
									// verificamos si el atributo g-name es igual a la busqueda
									if (element.childNodes[i].getAttribute('g-name').replace(/ /g, "") == '{{' + search + '}}') {
										// insertamos el valor
										element.childNodes[i].innerHTML = replace;
									}
									// si no contiene el atributo g-name buscamos por el contenido
								} else if ((element.childNodes[i].textContent.replace(/ /g, "") == '{{' + search + '}}')) {
									// si el contenido fue igual a la busqueda agregamos el valor
									element.childNodes[i].innerHTML = replace;
									element.childNodes[i].setAttribute('g-name', '{{ ' + search + ' }}');
								}
							}
						} else { // si es input
							// validamos que es un hijo válido
							if (element.childNodes[i].tagName && element.childNodes[i].getAttribute('g-name')) {
								// obtenemos el atributo g-name y si este es acorde a la busqueda
								if ((element.childNodes[i].getAttribute('g-name').replace(/ /g, "") == '{{' + search + '}}')) {
									// añadimos el valor
									element.childNodes[i].value = replace;
								}
							}
						}
					}
				} else { // si el nodo padre no contiene hijos
					// verificamos que es un hijo válido y que no es input
					if ((element.tagName) && (element.tagName !== 'INPUT')) {
						// validamos si el elemento contiene el atributo g-name
						if (element.getAttribute('g-name')) {
							// si el elemento contiene la busqueda, la reemplazamos
							if (element.getAttribute('g-name').replace(/ /g, "") == '{{' + search + '}}') {
								element.innerHTML = replace;
							}
							// si no contiene g-name buscamos sobre el contenido
						} else if (element.textContent.replace(/ /g, "") == '{{' + search + '}}') {
							element.innerHTML = replace;
							element.setAttribute('g-name', '{{ ' + search + ' }}');
						}
					} else { // si es input
						if (element.tagName && element.getAttribute('g-name')) {
							if ((element.getAttribute('g-name').replace(/ /g, "") == '{{' + search + '}}')) {
								element.value = replace;
							}
						}
					}
				}
			} else {
				genesysExeption("005");
			}
		}
	})

	// módulo de eventos
	// Registro de los listeners agregados con event(). removeEventListener solo funciona con la
	// misma referencia de función que se pasó a addEventListener, por eso se guarda cada pareja.
	_root.listeners = new WeakMap();

	// devuelve el valor "capture" de un listener a partir de las opciones (boolean u objeto)
	_root.captureOf = function (options) {
		return (typeof options === 'object' && options !== null) ? !!options.capture : !!options;
	};

	genesys.fn.extend({

		event: function (listener, fn, options) {
			var els = _root.getElements(this.context),
				listeners, type, handler, registry, capture;

			if (!options) {
				options = false;
			}

			if ((typeof listener === 'string') && (genesys.isFunction(fn))) {
				capture = _root.captureOf(options);
				// soporta un evento o varios separados por coma: 'click, touchstart'
				listeners = listener.split(',');
				for (var eIdx = 0; eIdx < els.length; eIdx++) {
					(function (el) {
						var elCtx = genesys(el);
						// conservamos el contexto: dentro de fn, this es el objeto genesys
						handler = function (e) {
							return fn.call(elCtx, e);
						};
						registry = _root.listeners.get(el) || [];
						for (var i = 0; i < listeners.length; i++) {
							type = listeners[i].replace(/ /g, "");
							if (type) {
								el.addEventListener(type, handler, options);
								registry.push({ type: type, fn: fn, handler: handler, capture: capture });
							}
						}
						_root.listeners.set(el, registry);
					})(els[eIdx]);
				}
			} else {
				genesysExeption("004");
			}
			return this;
		},

		// quita un listener agregado con event(). Se debe pasar la misma función (y el mismo
		// valor de capture, si se usó) que se utilizó al agregarlo.
		removeEvent: function (listener, fn, options) {
			var els = _root.getElements(this.context),
				listeners, type, registry, capture, entry;

			if ((typeof listener === 'string') && (genesys.isFunction(fn))) {
				capture = _root.captureOf(options);
				listeners = listener.split(',');
				for (var eIdx = 0; eIdx < els.length; eIdx++) {
					var element = els[eIdx];
					registry = _root.listeners.get(element);
					if (registry) {
						for (var i = 0; i < listeners.length; i++) {
							type = listeners[i].replace(/ /g, "");
							for (var j = registry.length - 1; j >= 0; j--) {
								entry = registry[j];
								if ((entry.type === type) && (entry.fn === fn) && (entry.capture === capture)) {
									element.removeEventListener(type, entry.handler, entry.capture);
									registry.splice(j, 1);
								}
							}
						}
						if (registry.length === 0) {
							_root.listeners.delete(element);
						}
					}
				}
			} else {
				genesysExeption("004");
			}
			return this;
		},

		// gestos táctiles y swipe modernizados (Pointer Events con respaldo a Touch Events)
		// Opciones: allowedTime (ms, por defecto 300), threshold (px, por defecto 24),
		// start, onSwipe, swl, swr, swu, swd
		touch: function (options) {
			var els = _root.getElements(this.context);
			if (!els.length) {
				return this;
			}
			if (!genesys.isPlainObject(options)) {
				options = {};
			}

			var allowedTime = (typeof options.allowedTime === 'number' && options.allowedTime > 0)
				? options.allowedTime : 300;
			var threshold = (typeof options.threshold === 'number' && options.threshold >= 0)
				? options.threshold : 24;

			var bindSingle = function (targetEl) {
				var ctx = genesys(targetEl);
				var xDown = null,
					yDown = null,
					xUp = null,
					yUp = null,
					startTime = 0,
					moved = false,
					activePointerId = null;

				var resetGesture = function () {
					xDown = null;
					yDown = null;
					xUp = null;
					yUp = null;
					startTime = 0;
					moved = false;
					activePointerId = null;
				};

				var onStart = function (x, y, rawEvent) {
					startTime = Date.now();
					xDown = x;
					yDown = y;
					xUp = x;
					yUp = y;
					moved = false;
					if (genesys.isFunction(options.start)) {
						options.start.call(ctx, rawEvent);
					}
				};

				var onMove = function (x, y) {
					if (xDown === null || yDown === null) {
						return;
					}
					xUp = x;
					yUp = y;
					if (Math.abs(xDown - xUp) > 2 || Math.abs(yDown - yUp) > 2) {
						moved = true;
					}
				};

				var onEnd = function (rawEvent) {
					if (xDown === null || yDown === null) {
						resetGesture();
						return;
					}
					var elapsedTime = Date.now() - startTime;
					var xDif = xDown - xUp;
					var yDif = yDown - yUp;
					var absX = Math.abs(xDif);
					var absY = Math.abs(yDif);
					var distance = Math.max(absX, absY);

					if (moved && elapsedTime <= allowedTime && distance >= threshold) {
						var direction = null;
						if (absX > absY) {
							direction = xDif > 0 ? 'left' : 'right';
						} else {
							direction = yDif > 0 ? 'up' : 'down';
						}

						var detail = {
							direction: direction,
							deltaX: -xDif,
							deltaY: -yDif,
							duration: elapsedTime,
							distance: distance,
							originalEvent: rawEvent
						};

						if (genesys.isFunction(options.onSwipe)) {
							options.onSwipe.call(ctx, detail);
						}
						if (direction === 'left' && genesys.isFunction(options.swl)) {
							options.swl.call(ctx, detail);
						} else if (direction === 'right' && genesys.isFunction(options.swr)) {
							options.swr.call(ctx, detail);
						} else if (direction === 'up' && genesys.isFunction(options.swu)) {
							options.swu.call(ctx, detail);
						} else if (direction === 'down' && genesys.isFunction(options.swd)) {
							options.swd.call(ctx, detail);
						}
					}
					resetGesture();
				};

				if (window.PointerEvent) {
					targetEl.addEventListener('pointerdown', function (e) {
						if (e.pointerType !== 'touch' && e.pointerType !== 'pen') {
							return;
						}
						if (activePointerId !== null) {
							return;
						}
						activePointerId = e.pointerId;
						onStart(e.clientX, e.clientY, e);
					});

					targetEl.addEventListener('pointermove', function (e) {
						if (e.pointerId !== activePointerId) {
							return;
						}
						onMove(e.clientX, e.clientY);
					});

					var finishPointer = function (e) {
						if (e.pointerId !== activePointerId) {
							return;
						}
						onEnd(e);
					};

					targetEl.addEventListener('pointerup', finishPointer);
					targetEl.addEventListener('pointercancel', resetGesture);
				} else {
					targetEl.addEventListener('touchstart', function (e) {
						if (!e.touches || !e.touches.length) {
							return;
						}
						onStart(e.touches[0].clientX, e.touches[0].clientY, e);
					}, { passive: true });

					targetEl.addEventListener('touchmove', function (e) {
						if (!e.touches || !e.touches.length) {
							return;
						}
						onMove(e.touches[0].clientX, e.touches[0].clientY);
					}, { passive: true });

					targetEl.addEventListener('touchend', function (e) {
						var touchPoint = (e.changedTouches && e.changedTouches[0]) || null;
						if (touchPoint && xDown !== null) {
							xUp = touchPoint.clientX;
							yUp = touchPoint.clientY;
						}
						onEnd(e);
					}, { passive: true });

					targetEl.addEventListener('touchcancel', resetGesture, { passive: true });
				}
			};

			for (var i = 0; i < els.length; i++) {
				bindSingle(els[i]);
			}
			return this;
		}

		// live: function()

	});

	// módulo para trabajar con los elementos del DOM

	genesys.fn.extend({
		drag: function (options) {
			if (!options) {
				options = {};
			}
			var els = _root.getElements(this.context);
			if (!els.length) {
				return this;
			}
			if (els.length > 1) {
				for (var i = 0; i < els.length; i++) {
					genesys(els[i]).drag(options);
				}
				return this;
			}
			var _private = {
				element: els[0],
				pointer: {
					x: undefined,
					y: undefined,
					_x: undefined,
					_y: undefined
				},
				options: {
					cursor: options.cursor || 'default',
					orientation: options.orientation || '',
					index: options.index,
					selectable: options.selectable,
					click: options.click || undefined,
					onDrag: options.onDrag || undefined,
					callback: options.callback || undefined
				},
				deep: genesys(els[0])
			};
			if (!_root.drag) {
				_root.drag = {
					index: 100
				};
			};

			_private.element.style.cursor = _private.options.cursor;
			_private.element.style.position = 'absolute';
			_private.element.style.margin = '0px';

			var docEl = document.documentElement,
				dragging = false,
				prevSelect = '';

			/*inicio: ejecuta click, sube el z-index y guarda la posición inicial del puntero*/
			var beginDrag = function (x, y) {
				dragging = true;
				if (_private.options.selectable == false) {
					prevSelect = docEl.style.userSelect || '';
					docEl.style.userSelect = 'none';
					docEl.style.webkitUserSelect = 'none';
				}
				if (genesys.isFunction(_private.options.click)) {
					_private.options.click.call(_private.deep);
				}
				if (_private.options.index) {
					_root.drag.index++;
					_private.element.style.zIndex = _root.drag.index;
				}
				_private.pointer = {
					_x: x,
					_y: y
				};
			};

			/*movimiento: calcula el desplazamiento y establece la nueva posición del elemento*/
			var moveDrag = function (x, y) {
				if (!dragging) {
					return;
				}
				_private.pointer.x = _private.pointer._x - x;
				_private.pointer.y = _private.pointer._y - y;
				_private.pointer._x = x;
				_private.pointer._y = y;

				switch (_private.options.orientation.toLowerCase()) {
					case 'vertical':
						_private.element.style.top = (_private.element.offsetTop - _private.pointer.y) + "px";
						break;
					case 'horizontal':
						_private.element.style.left = (_private.element.offsetLeft - _private.pointer.x) + "px";
						break;
					default:
						_private.element.style.top = (_private.element.offsetTop - _private.pointer.y) + "px";
						_private.element.style.left = (_private.element.offsetLeft - _private.pointer.x) + "px";
						break;
				}
				/*ejecuta función del usuario al realizar el drag*/
				if (genesys.isFunction(_private.options.onDrag)) {
					_private.options.onDrag.call(_private.deep);
				}
			};

			/*fin: detiene el drag al soltar (o si el sistema cancela el toque) y ejecuta el callback*/
			var endDrag = function () {
				if (!dragging) {
					return;
				}
				dragging = false;
				if (_private.options.selectable == false) {
					docEl.style.userSelect = prevSelect;
					docEl.style.webkitUserSelect = prevSelect;
				}
				if (genesys.isFunction(_private.options.callback)) {
					_private.options.callback.call(_private.deep);
				}
			};

			/*evita el arrastre nativo del navegador (imágenes, enlaces) que cancelaría el nuestro*/
			_private.element.addEventListener('dragstart', function (e) {
				e.preventDefault();
			});

			if (window.PointerEvent) {
				/*Pointer Events: mouse, dedo y lápiz con el mismo código*/
				var activeId = null;
				/*el navegador no debe desplazar ni ampliar la página mientras se arrastra el elemento*/
				_private.element.style.touchAction = 'none';

				_private.element.addEventListener('pointerdown', function (e) {
					/*un solo puntero a la vez; con mouse solo el botón principal*/
					if ((activeId !== null) || ((e.pointerType === 'mouse') && (e.button !== 0))) {
						return;
					}
					activeId = e.pointerId;
					/*con la captura, los movimientos llegan al elemento aunque el puntero salga de él*/
					try {
						_private.element.setPointerCapture(e.pointerId);
					} catch (err) { }
					beginDrag(e.clientX, e.clientY);
				});
				_private.element.addEventListener('pointermove', function (e) {
					if (e.pointerId === activeId) {
						moveDrag(e.clientX, e.clientY);
					}
				});
				var releasePointer = function (e) {
					if (e.pointerId !== activeId) {
						return;
					}
					activeId = null;
					try {
						_private.element.releasePointerCapture(e.pointerId);
					} catch (err) { }
					endDrag();
				};
				_private.element.addEventListener('pointerup', releasePointer);
				_private.element.addEventListener('pointercancel', releasePointer);
			} else {
				/*respaldo para navegadores sin Pointer Events: mouse y touch disponibles a la vez*/
				var pointOf = function (e) {
					return (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
				};
				var onMove = function (e) {
					var p = pointOf(e);
					moveDrag(p.clientX, p.clientY);
				};
				var onStop = function () {
					document.removeEventListener('mousemove', onMove);
					document.removeEventListener('touchmove', onMove);
					document.removeEventListener('mouseup', onStop);
					document.removeEventListener('touchend', onStop);
					document.removeEventListener('touchcancel', onStop);
					endDrag();
				};
				var onStart = function (e) {
					e = e || window.event;
					var isTouch = (e.type === 'touchstart'),
						p = pointOf(e);
					/*en touch se cancela el scroll y el mouse emulado; en mouse solo si no es seleccionable*/
					if (e.cancelable && (isTouch || _private.options.selectable == false)) {
						e.preventDefault();
					}
					if (dragging) {
						return;
					}
					beginDrag(p.clientX, p.clientY);
					document.addEventListener(isTouch ? 'touchmove' : 'mousemove', onMove);
					document.addEventListener(isTouch ? 'touchend' : 'mouseup', onStop);
					if (isTouch) {
						document.addEventListener('touchcancel', onStop);
					}
				};
				_private.element.addEventListener('mousedown', onStart);
				_private.element.addEventListener('touchstart', onStart);
			}
			return this;

		}
	});


	genesys.extend({
		isFunction: function (obj) {
			return typeof (obj) === "function";
		},

		isObject: function (obj) {
			return (obj !== null) && (typeof obj === "object");
		},

		isArray: Array.isArray || function (obj) {
			return genesys.type(obj) === "array";
		},

		// A crude way of determining if an object is a window
		isWindow: function (obj) {
			return obj && typeof obj === "object" && "setInterval" in obj;
		},

		isNaN: function (obj) {
			return obj == null || !rdigit.test(obj) || isNaN(obj);
		},

		type: function (obj) {
			return obj == null ?
				String(obj) :
				class2type[toString.call(obj)] || "object";
		},

		isPlainObject: function (obj) {
			// Must be an Object.
			// Because of IE, we also have to check the presence of the constructor property.
			// Make sure that DOM nodes and window objects don't pass through, as well
			if (!obj || genesys.type(obj) !== "object" || obj.nodeType || genesys.isWindow(obj)) {
				return false;
			}

			// Not own constructor property must be Object
			if (obj.constructor &&
				!hasOwn.call(obj, "constructor") &&
				!hasOwn.call(obj.constructor.prototype, "isPrototypeOf")) {
				return false;
			}

			// Own properties are enumerated firstly, so to speed up,
			// if last one is own, then all properties are own.

			var key;
			for (key in obj) { }

			return key === undefined || hasOwn.call(obj, key);
		}
	});

	genesys.fn.extend({
		each: function (index) {
			var els = _root.getElements(this.context);
			for (var i = 0; i < els.length; i++) {
				index.call(els[i], genesys(els[i]));
			}
			return this;
		}
	});


	// Detección de archivos ofuscados .idxdata y decodificación XOR (estilo AS3)
	_root.isIdxData = function (url) {
		if (typeof url !== 'string') {
			return false;
		}
		var cleanUrl = url.split('?')[0].split('#')[0].toLowerCase();
		return cleanUrl.slice(-8) === '.idxdata';
	};

	_root.bytesToBase64 = function (bytes) {
		var binary = '';
		var chunkSize = 0x8000;
		for (var i = 0; i < bytes.length; i += chunkSize) {
			var slice = bytes.subarray(i, i + chunkSize);
			binary += String.fromCharCode.apply(null, slice);
		}
		return window.btoa(binary);
	};

	_root.normalizeXorKey = function (keyInput) {
		var defaultBytes = [0x5A, 0xA3, 0x3C, 0x7E, 0x19, 0xD4];
		if (Array.isArray(keyInput) && keyInput.length > 0) {
			return keyInput.map(function (b) { return Number(b) & 0xFF; });
		}
		if (typeof keyInput === 'string' && keyInput.length > 0) {
			var out = [];
			for (var k = 0; k < keyInput.length; k++) {
				out.push(keyInput.charCodeAt(k) & 0xFF);
			}
			return out;
		}
		return defaultBytes;
	};

	_root.decodeIdxAudio = function (arrayBuffer, keyInput) {
		var keyBytes = _root.normalizeXorKey(keyInput);
		var view = new Uint8Array(arrayBuffer);
		var out = new Uint8Array(view.length);
		var kLen = keyBytes.length;
		for (var i = 0; i < view.length; i++) {
			out[i] = view[i] ^ keyBytes[i % kLen];
		}
		return 'data:audio/mpeg;base64,' + _root.bytesToBase64(out);
	};

	/*sndPlaySound*/
	genesys.sndPlaySound = function (options) {
		if (!_root.sound) {
			_root.sound = []; /*contiene los id (tracks) */
			_root.pausedGroup = []; /*id de las pistas pausadas por pause() sin id, para reanudarlas*/
			_root.sound.easy = false;
		}

		var _private = {}; /*contiene las propiedades que se utilizan en sndPlaySound*/


		/*Verificamos si options no es tipo objeto*/
		if (!genesys.isObject(options)) {/*configuramos propiedades predeterminadas*/
			_private.sound = {
				'src': options, 'streaming': false, 'volume': 0.5, 'stopMixers': true, 'loop': undefined, 'startIn': 0,
				'onLoad': undefined, 'onLoading': undefined, 'onPlay': undefined, 'onWaiting': undefined, 'afterWaiting': undefined,
				'onError': undefined, 'timeUpdate': undefined, 'seek': undefined, 'soundWave': undefined,
				'soundComplete': undefined, 'enabledHTML': true
			};
		} else {/* si options es tipo objeto configuramos las propiedades establecidas por el usuario*/
			/*validamos si alguna propiedad no está establecida y configurar el valor predeterminado.*/
			if ((options.volume === undefined) || (options.volume === null) || (options.volume < 0) || (options.volume > 1)) {
				options.volume = 0.5;
			}
			if ((options.stopMixers === undefined) || (options.stopMixers === null)) {
				options.stopMixers = true;
			}
			if ((options.startIn === undefined) || (options.startIn === null)) {
				options.startIn = 0;
			}
			if ((options.enabledHTML === undefined) || (options.enabledHTML === null)) {
				options.enabledHTML = true;
			}

			_private.sound = {
				'src': options.src, 'streaming': options.streaming, 'volume': options.volume, 'stopMixers': options.stopMixers, 'loop': options.loop,
				'startIn': options.startIn, 'onLoad': options.onLoad, 'onLoading': options.onLoading, 'onPlay': options.onPlay,
				'onWaiting': options.onWaiting, 'afterWaiting': options.afterWaiting, 'onError': options.onError,
				'timeUpdate': options.timeUpdate, 'seek': options.seek, 'soundWave': options.soundWave, 'soundComplete': options.soundComplete,
				'enabledHTML': options.enabledHTML
			};
		}

		/*Inicializamos el player a utilizar Flash o HTML5*/
		if (_private.sound.enabledHTML) {
			_private.fn = { /*creación y asignación de métodos */
				main: function () {
					/* verificamos si stopMixers es true */
					if (_private.sound.stopMixers) {
						/*invocamos al método stopMixers*/
						if (genesys.sndPlaySound.stopMixers()) {
							/*si stopMixers devuelve true*/
							this.init();
						} else {
							this.error();
						}
					} else {/*si el usuario no asigno stopMixers true*/
						this.init();
					}
				},
				init: function () {
					var src = _private.sound.src;
					var existingIndex = _root.sound.indexOf(src);

					/*verificamos si el sonido ya existe en _root.sound sin duplicar entradas ni re-descargar blob*/
					if (existingIndex !== -1 && _root.sound[src]) {
						var track = _root.sound[src];
						track.volume = _private.sound.volume;
						track.currentTime = _private.sound.startIn || 0;
						/*habilitamos el procesamiento de soundWave si la función está definida*/
						this.registerWave(src);
						if (typeof _private.sound.soundWave === 'function') {
							if (!track.audioContext) {
								this.createAnalyser();
							} else {
								/*si ya hay un bucle del analizador corriendo, lo reemplazamos para no duplicarlo*/
								if (track.rafId) {
									window.cancelAnimationFrame(track.rafId);
									track.rafId = null;
								}
								this.soundWave(src);
							}
						}
						this.play(src, _private.sound.volume);
						return;
					}

					this.addItem();
				},
				addItem: function () {
					//try{
					var src = _private.sound.src;
					/*añadimos el elemento al array*/
					_root.sound.push(src);
					/*creamos el nuevo contexto de audio*/
					_root.sound[src] = new Audio();

					/*configuramos los parametros para la reproduccion*/
					_root.sound[src].isPlay = false;
					_root.sound[src].rafId = null;
					this.registerWave(src);
					_root.sound[src].startIn = _private.sound.startIn;
					var trackSrc = _private.sound.src;
					var isIdx = _root.isIdxData(trackSrc);
					var xorKey = (genesys.isObject(options) && options.xorKey) ? options.xorKey : undefined;
					_root.sound[trackSrc].currentTime = _private.sound.startIn;
					_root.sound[trackSrc].volume = _private.sound.volume;
					_root.sound[trackSrc].rafId = null;

					/*Listeners...*/
					/*onLoad: al iniciar la carga del medio (con descarga completa se avisa al iniciar la descarga)*/
					if (typeof _private.sound.onLoad === 'function') {
						_root.sound[trackSrc].addEventListener('loadstart', function () {
							if (_root.sound[trackSrc].manualLoad) {
								return;
							}
							_private.sound.onLoad();
						});
					}
					/*play: al iniciar la reproduccion del medio*/
					if (typeof _private.sound.onPlay === 'function') {
						_root.sound[trackSrc].addEventListener('play', function () {
							_private.sound.onPlay();
						});
					}
					/*progress: carga del buffer del medio (en streaming; con descarga completa el avance lo informa la descarga)*/
					_root.sound[trackSrc].addEventListener('progress', function () {
						if (_root.sound[trackSrc].manualLoad) {
							return;
						}
						if (_root.sound[trackSrc].buffered.length > 0) {
							_private.end = _root.sound[trackSrc].buffered.end(0);
							_private.duration = _root.sound[trackSrc].duration;
							_private.percent = Math.round(((_private.end / _private.duration) * 100));
							try {
								_private.sound.onLoading.call(_private.percent, _private.percent);
							} catch (e) { }
						}
					});
					/*timeUpdate: al actualizar el currentTime del medio*/
					if (typeof _private.sound.timeUpdate === 'function') {
						_private.sound.time = {};
						_private.sound.time.duration = {};
						_private.sound.durationReady = false;
						_root.sound[trackSrc].addEventListener('timeupdate', function () {
							_private.fn.timeUpdate(trackSrc);
						});
					}
					/*onWaiting: al detenerse el medio por falta de datos*/
					if (typeof _private.sound.onWaiting === 'function') {
						_root.sound[trackSrc].addEventListener('waiting', function () {
							_private.sound.onWaiting();
						});
					}
					/*afterWaiting: cuando el reproductor esta listo despues de una falta de datos*/
					if (typeof _private.sound.afterWaiting === 'function') {
						_root.sound[trackSrc].addEventListener('playing', function () {
							_private.sound.afterWaiting();
						});
					}
					/*soundComplete / loop: al finalizar el medio*/
					_root.sound[trackSrc].addEventListener('ended', function () {
						var track = _root.sound[trackSrc];
						track.isPlay = false;
						track.status = 'ended';
						if (track.rafId) {
							window.cancelAnimationFrame(track.rafId);
							track.rafId = null;
						}
						/*sin loop la pista terminó: la animación vuelve al reposo*/
						if ((_private.sound.loop == undefined) && (typeof track.resetWave === 'function')) {
							track.resetWave();
						}
						if ((typeof _private.sound.soundComplete === 'function') && (_private.sound.loop == undefined)) {
							_private.sound.soundComplete();
						}
						if (_private.sound.loop !== undefined) {
							track.currentTime = _private.sound.loop;
							_private.fn.play(trackSrc, _private.sound.volume);
							/*reanudamos el analizador, que se detuvo al terminar la pista*/
							if ((typeof _private.sound.soundWave === 'function') && track.audioContext) {
								_private.fn.soundWave(trackSrc);
							}
						}
					});
					/*onError: cuando existe un error en el procesamiento del medio*/
					if (typeof _private.sound.onError === 'function') {
						_root.sound[trackSrc].addEventListener('error', function () {
							_private.sound.onError();
						});
					}
					/*definimos los listeners para el seek (mouse, touch y lápiz)*/
					if (_private.sound.seek !== undefined) {
						_private.sound.seek = {
							'parent': document.querySelector(_private.sound.seek[0]),
							'fn': _private.sound.seek[1],
							'hold': false,
							'pointerId': null
						};
						var seekState = _private.sound.seek,
							seekBar = seekState.parent,
							seekX = function (e) {
								var p = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
								return p.clientX;
							};
						if (seekBar) {
							if (window.PointerEvent) {
								/*la barra permite el scroll vertical de la página; el movimiento horizontal lo maneja el seek*/
								if (!seekBar.style.touchAction) {
									seekBar.style.touchAction = 'pan-y';
								}
								seekBar.addEventListener('pointerdown', function (e) {
									if ((seekState.hold) || ((e.pointerType === 'mouse') && (e.button !== 0))) {
										return;
									}
									seekState.hold = true;
									seekState.pointerId = e.pointerId;
									/*con la captura, el arrastre sigue funcionando aunque el puntero salga de la barra*/
									try {
										seekBar.setPointerCapture(e.pointerId);
									} catch (err) { }
									_private.fn.seek(e.clientX, seekBar, seekState.fn);
								});
								seekBar.addEventListener('pointermove', function (e) {
									if (seekState.hold && (e.pointerId === seekState.pointerId)) {
										_private.fn.seek(e.clientX, seekBar, seekState.fn);
									}
								});
								var seekRelease = function (e) {
									if (e.pointerId !== seekState.pointerId) {
										return;
									}
									seekState.hold = false;
									seekState.pointerId = null;
									try {
										seekBar.releasePointerCapture(e.pointerId);
									} catch (err) { }
								};
								seekBar.addEventListener('pointerup', seekRelease);
								seekBar.addEventListener('pointercancel', seekRelease);
							} else {
								/*respaldo sin Pointer Events: mouse y touch*/
								var seekStop = function () {
									seekState.hold = false;
								};
								var seekMove = function (e) {
									if (seekState.hold) {
										_private.fn.seek(seekX(e), seekBar, seekState.fn);
									}
								};
								var seekStart = function (e) {
									if (e.type === 'touchstart' && e.cancelable) {
										e.preventDefault();
									}
									seekState.hold = true;
									_private.fn.seek(seekX(e), seekBar, seekState.fn);
								};
								seekBar.addEventListener('mousedown', seekStart);
								seekBar.addEventListener('touchstart', seekStart);
								window.addEventListener('mousemove', seekMove);
								window.addEventListener('touchmove', seekMove);
								window.addEventListener('mouseup', seekStop);
								window.addEventListener('touchend', seekStop);
								window.addEventListener('touchcancel', seekStop);
							}
						}
					}
					/*Creamos el analizador de audio si la función soundWave está definida*/
					if (typeof _private.sound.soundWave === 'function') {
						this.createAnalyser();
					}
					/*al cambiar el src el navegador reinicia el tiempo: aplicamos startIn cuando hay metadatos*/
					var applyStartIn = function () {
						if (_private.sound.startIn > 0) {
							var onMeta = function () {
								_root.sound[trackSrc].removeEventListener('loadedmetadata', onMeta);
								_root.sound[trackSrc].currentTime = _private.sound.startIn;
							};
							_root.sound[trackSrc].addEventListener('loadedmetadata', onMeta);
						}
					};
					var bindPlayback = function () {
						/*canplaythrough: inicia la reproduccion cuando se estima que esta no se detendrá por falta de datos
						esta acción se ejecuta si streaming es true*/
						if ((_private.sound.streaming) ) {
							_root.sound[trackSrc].addEventListener('canplaythrough', function () {
								/*invocamos al metodo play */
								_private.fn.play(trackSrc);
							});
						} else {
							/*invocamos al metodo play */
							_private.fn.play(trackSrc);
						}
					};

					if (isIdx) {
						fetch(trackSrc)
							.then(function (response) {
								if (!response.ok) {
									throw new Error('Error al cargar el audio .idxdata: ' + response.statusText);
								}
								return response.arrayBuffer();
							})
							.then(function (buffer) {
								_root.sound[trackSrc].src = _root.decodeIdxAudio(buffer, xorKey);
								_root.sound[trackSrc].load();
								bindPlayback();
							})
							.catch(function () {
								_private.fn.error();
							});
					} else if (_private.sound.streaming) {
						/*streaming true: se reproduce mientras se descarga, sin esperar el archivo completo*/
						_root.sound[trackSrc].src = trackSrc;
						applyStartIn();
						bindPlayback();
					} else {
						/*streaming false o sin definir: se descarga el archivo completo y luego se reproduce*/
						var xhr = new XMLHttpRequest(),
							lastPercent = -1,
							directLoad = function () {
								/*sin acceso por XHR (CORS o file://): carga directa, se espera a canplaythrough*/
								_root.sound[trackSrc].manualLoad = false;
								_root.sound[trackSrc].src = trackSrc;
								applyStartIn();
								bindPlayback();
							},
							reportLoading = function (percent) {
								if ((percent !== lastPercent) && (typeof _private.sound.onLoading === 'function')) {
									lastPercent = percent;
									_private.sound.onLoading.call(percent, percent);
								}
							};
						_root.sound[trackSrc].manualLoad = true;
						if (typeof _private.sound.onLoad === 'function') {
							_private.sound.onLoad();
						}
						xhr.open('GET', trackSrc, true);
						xhr.responseType = 'blob';
						xhr.onprogress = function (e) {
							if (e.lengthComputable && e.total > 0) {
								reportLoading(Math.round((e.loaded / e.total) * 100));
							}
						};
						xhr.onload = function () {
							var ok = ((xhr.status >= 200) && (xhr.status < 300)) || ((xhr.status === 0) && xhr.response && (xhr.response.size > 0));
							if (!ok) {
								_private.fn.error();
								return;
							}
							reportLoading(100);
							_root.sound[trackSrc].src = window.URL.createObjectURL(xhr.response);
							applyStartIn();
							bindPlayback();
						};
						xhr.onerror = directLoad;
						xhr.send();
					}

					//}catch(e){}
				},
				play: function (context, params) { /*reproducimos el sonido*/
					_root.sound[context].play();
					if (_root.sound[context].status == 'stop') {
						_root.sound[context].currentTime = _private.sound.startIn;
						_root.sound[context].status = ''
					}
					if (params !== undefined) {
						_root.sound[context].volume = params;
					}
					_root.sound[context].isPlay = true;
					_root.sound[context].status = 'play';
				},
				error: function () {
					if (typeof _private.sound.onError === 'function') {
						_private.sound.onError();
					}
				},
				seek: function (clientX, parent, fn) {
					/*obtenemos la posición del puntero dentro del contenedor seek*/
					var rect = parent.getBoundingClientRect();
					if (!rect.width) {
						return;
					}
					_private.sound.seek.xPos = (clientX - rect.left);
					if (_root.sound[_private.sound.src].isPlay) {
						/*obtenemos el porcentaje de click dentro del seek*/
						_private.sound.seek.percent = Math.round((_private.sound.seek.xPos * 100) / rect.width);
						if (_private.sound.seek.percent > 100) {
							_private.sound.seek.percent = 100;
						}
						if (_private.sound.seek.percent < 0) {
							_private.sound.seek.percent = 0;
						}
						/*establecemos el nuevo tiempo*/
						_root.sound[_private.sound.src].currentTime = ((_private.sound.seek.percent * _root.sound[_private.sound.src].duration) / 100);
						if (genesys.isFunction(fn)) {
							fn.call(_private.sound.seek.percent, _private.sound.seek.percent);
						}
					}
				},
				timeUpdate: function (context) {
					if (!_private.sound.durationReady) {
						_private.sound.time.duration = function (format) {
							_private.sound.time.duration.ss = parseInt(_root.sound[context].duration % 60); /*segundos*/
							_private.sound.time.duration.mm = parseInt(_root.sound[context].duration / 60); /*minutos*/
							_private.sound.time.duration.hh = parseInt(_private.sound.time.duration.mm / 60); /*horas*/
							if (_private.sound.time.duration.ss < 10) { /*si los segundos son menor a 10*/
								_private.sound.time.duration.ss = '0' + _private.sound.time.duration.ss;
							}
							if (_private.sound.time.duration.mm < 10) { /*si los minutos son menor a 10*/
								_private.sound.time.duration.mm = '0' + _private.sound.time.duration.mm;
							}
							if (_private.sound.time.duration.mm > 59) { /*si los minutos son menor a 59*/
								_private.sound.time.duration.mm = + (_private.sound.time.duration.mm - (_private.sound.time.duration.hh * 59) - _private.sound.time.duration.hh);
								if (_private.sound.time.duration.mm < 10) { /*si los minutos son menor a 10*/
									_private.sound.time.duration.mm = '0' + _private.sound.time.duration.mm;
								}
							}
							if (_private.sound.time.duration.hh < 10) { /*si las horas son menor a 10*/
								_private.sound.time.duration.hh = '0' + _private.sound.time.duration.hh;
							}
							isNaN(_private.sound.time.duration.ss) ? _private.sound.time.duration.ss = '00' : '';
							isNaN(_private.sound.time.duration.mm) ? _private.sound.time.duration.mm = '00' : '';
							isNaN(_private.sound.time.duration.hh) ? _private.sound.time.duration.hh = '00' : '';
							switch (format.toLowerCase()) {
								case 'ss':
									return _private.sound.time.duration.ss;
									break;
								case 'mm':
									return _private.sound.time.duration.mm;
									break;
								case 'hh':
									return _private.sound.time.duration.hh;
									break;
								case 'mm:ss':
									return _private.sound.time.duration.mm + ':' + _private.sound.time.duration.ss;
									break;
								case 'hh:mm:ss':
									return _private.sound.time.duration.hh + ':' + _private.sound.time.duration.mm + ':' + _private.sound.time.duration.ss;
									break;
								default:
									return '-:-:-';
									break;
							}
						}
					}
					_private.sound.durationReady = true;

					/*Obtenemos el progreso de tiempo del medio*/
					_private.sound.time.progress = function (format) {
						_private.sound.time.progress.ss = parseInt(_root.sound[context].currentTime % 60); /*segundos*/
						_private.sound.time.progress.mm = parseInt(_root.sound[context].currentTime / 60); /*minutos*/
						_private.sound.time.progress.hh = parseInt(_root.sound[context].currentTime / 3600); /*horas*/
						if (_private.sound.time.progress.ss < 10) { /*si los segundos son menor a 10*/
							_private.sound.time.progress.ss = '0' + _private.sound.time.progress.ss;
						}
						if (_private.sound.time.progress.mm < 10) { /*si los minutos son menor a 10*/
							_private.sound.time.progress.mm = '0' + _private.sound.time.progress.mm;
						}
						if (_private.sound.time.progress.mm > 59) { /*si los minutos son mayor a 59*/
							_private.sound.time.progress.mm = + (_private.sound.time.progress.mm - (_private.sound.time.progress.hh * 59) - _private.sound.time.progress.hh);
							if (_private.sound.time.progress.mm < 10) { /*si los minutos son menor a 10*/
								_private.sound.time.progress.mm = '0' + _private.sound.time.progress.mm;
							}
						}
						if (_private.sound.time.progress.hh < 10) { /*si las horas son menor a 10*/
							_private.sound.time.progress.hh = '0' + _private.sound.time.progress.hh;
						}
						isNaN(_private.sound.time.progress.ss) ? _private.sound.time.progress.ss = '00' : '';
						isNaN(_private.sound.time.progress.mm) ? _private.sound.time.progress.mm = '00' : '';
						isNaN(_private.sound.time.progress.hh) ? _private.sound.time.progress.hh = '00' : '';
						switch (format.toLowerCase()) {
							case 'ss':
								return _private.sound.time.progress.ss;
								break;
							case 'mm':
								return _private.sound.time.progress.mm;
								break;
							case 'hh':
								return _private.sound.time.progress.hh;
								break;
							case 'mm:ss':
								return _private.sound.time.progress.mm + ':' + _private.sound.time.progress.ss;
								break;
							case 'hh:mm:ss':
								return _private.sound.time.progress.hh + ':' + _private.sound.time.progress.mm + ':' + _private.sound.time.progress.ss;
								break;
							default:
								return '-:-:-';
								break;
						}
					}
					/*obtenemos el porcentaje de progreso del medio*/
					_private.sound.time.current = _root.sound[context].currentTime;
					_private.sound.time.percent = ((_root.sound[context].currentTime * 100) /
						(_root.sound[context].duration));


					if (_root.sound[context].isPlay) {
						_private.sound.timeUpdate.call(_private.sound.time, _private.sound.time);
					}
				},
				createAnalyser: function () {
					var src = _private.sound.src;
					/*Preparamos el contexto para la pista de audio actual*/
					_root.sound[src].audioContext = {};
					/*Igualamos los contextos para los diferentes navegadores*/
					window.AudioContext = window.AudioContext || window.webkitAudioContext;
					/*creamos un nuevo contexto*/
					_root.sound[src].audioContext.context = new AudioContext();
					/*creamos el analizador de frecuencia*/
					_root.sound[src].audioContext.analyser = _root.sound[src].audioContext.context.createAnalyser();
					_root.sound[src].audioContext.created = true;
					/*creamos el media element*/
					_root.sound[src].audioContext.source =
						_root.sound[src].audioContext.context.createMediaElementSource(_root.sound[src]);
					/*conectamos con el analizador de frecuencia*/
					_root.sound[src].audioContext.source.connect(_root.sound[src].audioContext.analyser);
					/*conectamos con el destino*/
					_root.sound[src].audioContext.analyser.connect(_root.sound[src].audioContext.context.destination);
					// _root.sound[ src ].audioContext.analyser.fftSize = 2048;
					_root.sound[src].audioContext.bitArray = new Uint8Array(_root.sound[src].audioContext.analyser.frequencyBinCount);
					this.soundWave(src);
				},
				registerWave: function (src) {
					/*pause() vive fuera de esta llamada y no puede ver _private: guardamos en la pista cómo reactivar su analizador*/
					_root.sound[src].startWave = function () {
						var track = _root.sound[src];
						if ((typeof _private.sound.soundWave === 'function') && track.audioContext && !track.rafId) {
							_private.fn.soundWave(src);
						}
					};
					/*al detenerse el analizador (pausa, stop o fin de pista) enviamos a soundWave un último cuadro con todos los
					valores en 0, para que la animación vuelva a su estado de reposo en vez de quedar congelada en el último cuadro*/
					_root.sound[src].resetWave = function () {
						var track = _root.sound[src];
						if ((typeof _private.sound.soundWave === 'function') && track.audioContext && track.audioContext.bitArray) {
							track.audioContext.bitArray.fill(0);
							try {
								_private.sound.soundWave.apply(_private.fn, [track.audioContext.bitArray]);
							} catch (e) {
								console.error('genesys.sndPlaySound -> soundWave:', e);
							}
						}
					};
				},
				soundWave: function (trackSrc) {
					var activeSrc = trackSrc || _private.sound.src;
					var track = _root.sound[activeSrc];
					if (!track || !track.audioContext || !track.audioContext.analyser) {
						return;
					}
					track.audioContext.analyser.getByteFrequencyData(track.audioContext.bitArray);
					_private.sound.soundWave.apply(this, [track.audioContext.bitArray]);
					track.rafId = window.requestAnimationFrame(function () {
						_private.fn.soundWave(activeSrc);
					});
				}
			}
			_private.fn.main();
		} else {
			/*Flash Player*/
			console.warn('Shockwave flash is deprecated, please enabled HTML API or remove property -> enabledHTML, ');
		}
	};

	/*detiene una o todas las pistas de audio */
	genesys.sndPlaySound.stopMixers = genesys.sndPlaySound.prototype = function (id) {
		try {
			/*probamos detener el o los sonidos segun se especifique en la función*/
			if ((id !== undefined) && (id !== null)) {
				if (_root.sound[id] && _root.sound[id].isPlay) {
					// _root.sound[id].currentTime = _root.sound[id].startIn;
					_root.sound[id].pause();
					_root.sound[id].isPlay = false;
					_root.sound[id].status = 'stop';
					if (_root.sound[id].rafId) {
						window.cancelAnimationFrame(_root.sound[id].rafId);
						_root.sound[id].rafId = null;
					}
					if (typeof _root.sound[id].resetWave === 'function') {
						_root.sound[id].resetWave();
					}
				} else if (_root.sound[id] && _root.sound[id].rafId) {
					/*la pista aún no suena (p. ej. se está descargando) pero su analizador ya corre: lo detenemos*/
					window.cancelAnimationFrame(_root.sound[id].rafId);
					_root.sound[id].rafId = null;
				}
			} else { /*iteramos sobre todos los sonidos para detenerlos*/
				if (_root.sound.length > 0) { /*verificamos que _root.sound contenga por lo menos un valor*/
					for (var i = 0; i < _root.sound.length; i++) {
						var trackKey = _root.sound[i];
						if (_root.sound[trackKey] && _root.sound[trackKey].isPlay) {
							// _root.sound[trackKey].currentTime = _root.sound[trackKey].startIn;
							_root.sound[trackKey].pause();
							_root.sound[trackKey].isPlay = false;
							_root.sound[trackKey].status = 'stop';
							if (_root.sound[trackKey].rafId) {
								window.cancelAnimationFrame(_root.sound[trackKey].rafId);
								_root.sound[trackKey].rafId = null;
							}
							if (typeof _root.sound[trackKey].resetWave === 'function') {
								_root.sound[trackKey].resetWave();
							}
						} else if (_root.sound[trackKey] && _root.sound[trackKey].rafId) {
							/*la pista aún no suena pero su analizador ya corre: lo detenemos*/
							window.cancelAnimationFrame(_root.sound[trackKey].rafId);
							_root.sound[trackKey].rafId = null;
						}
					}
				}
			}
			return true;
		} catch (e) {
			return false;
		}
	};

	/*pausa o reanuda pistas de audio.
	pause(id): si la pista suena la pausa; si estaba pausada la reanuda.
	pause():   si hay pistas sonando las pausa todas; si no hay ninguna sonando, reanuda las que pausó la llamada anterior.
	Devuelve true si pausó o reanudó alguna pista y false si no había nada que hacer. */
	genesys.sndPlaySound.pause = genesys.sndPlaySound.prototype = function (id) {
		var changed = false,
			key, track, group, playing, i;

		/*pausa una pista y detiene su analizador*/
		var pauseTrack = function (key) {
			var track = _root.sound[key];
			track.pause();
			track.isPlay = false;
			track.status = 'pause';
			if (track.rafId) {
				window.cancelAnimationFrame(track.rafId);
				track.rafId = null;
			}
			if (typeof track.resetWave === 'function') {
				track.resetWave();
			}
		};

		/*reanuda una pista pausada y reactiva su analizador (soundWave)*/
		var resumeTrack = function (key) {
			var track = _root.sound[key],
				started;
			track.isPlay = true;
			track.status = 'play';
			/*si el navegador dejó el AudioContext suspendido, lo reactivamos*/
			if (track.audioContext && track.audioContext.context && (track.audioContext.context.state === 'suspended')) {
				try {
					track.audioContext.context.resume();
				} catch (e) { }
			}
			started = track.play();
			if (started && (typeof started.catch === 'function')) {
				started.catch(function () {
					/*el navegador rechazó la reproducción: la pista sigue pausada*/
					track.isPlay = false;
					track.status = 'pause';
					if (track.rafId) {
						window.cancelAnimationFrame(track.rafId);
						track.rafId = null;
					}
				});
			}
			if (typeof track.startWave === 'function') {
				track.startWave();
			}
		};

		/*_root.sound se crea en la primera llamada a sndPlaySound: antes de eso no hay pistas*/
		if (!_root.sound || !_root.pausedGroup) {
			return false;
		}

		if ((id !== undefined) && (id !== null)) {
			track = _root.sound[id];
			if (!track) {
				return false;
			}
			/*una pista manejada por id sale del grupo de la pausa global*/
			_root.pausedGroup = _root.pausedGroup.filter(function (k) {
				return k !== id;
			});
			if (track.isPlay) {
				pauseTrack(id);
				changed = true;
			} else if (track.status === 'pause') {
				resumeTrack(id);
				changed = true;
			}
			/*si la pista aún no inicia, ya terminó o fue detenida con stopMixers, no hay nada que pausar ni reanudar*/
			return changed;
		}

		/*sin id: afecta a todas las pistas*/
		group = _root.pausedGroup;
		playing = [];
		for (i = 0; i < _root.sound.length; i++) {
			key = _root.sound[i];
			if (_root.sound[key] && _root.sound[key].isPlay) {
				playing.push(key);
			}
		}
		if (playing.length > 0) {
			for (i = 0; i < playing.length; i++) {
				pauseTrack(playing[i]);
				if (group.indexOf(playing[i]) === -1) {
					group.push(playing[i]);
				}
			}
			return true;
		}
		/*no hay nada sonando: reanudamos las pistas que pausó esta función*/
		_root.pausedGroup = [];
		for (i = 0; i < group.length; i++) {
			track = _root.sound[group[i]];
			if (track && !track.isPlay && (track.status === 'pause')) {
				resumeTrack(group[i]);
				changed = true;
			}
		}
		return changed;
	};
	/*manipula el volume de una o todas las pistas de audio */
	genesys.sndPlaySound.volume = genesys.sndPlaySound.prototype = function (value, ref) {
		try {
			/*validamos que value este definido y que el valor este en el rango */
			if ((value !== undefined) && (value >= 0) && (value <= 1)) {
				/* validamos si existe una referencia*/
				if (ref !== undefined) {
					/*aplicamos el valor sobre la referencia si está en reproduccion*/
					if (_root.sound[ref].isPlay) {
						_root.sound[ref].volume = value;
					}
				} else {
					/*iteramos y aplicamos el valor a cada elemento que este en reproduccion */
					for (var i = 0; i < _root.sound.length; i++) {
						if (_root.sound[_root.sound[i]].isPlay) {
							_root.sound[_root.sound[i]].volume = value;
						}
					}
				}

			}
		} catch (e) { }
	};

	genesys.ajax = function (options, callback) {
		var _local = {
			options: {},
			xhr: undefined,
			fn: {
				createXHR: function () { /*función que crea el objeto xhr*/
					if (window.XMLHttpRequest) {
						_local.xhr = new XMLHttpRequest();
					}
				},
				noCache: function () { /*Método que devuelve la marca de tiempo actual para evitar la caché*/
					return new Date().getTime();
				}
			}
		};

		if (typeof options === 'string') {
			_local.options = {
				'async': true,
				'method': 'get',
				'location': options,
				'args': '',
				'onError': undefined,
				'dataArrival': undefined,
			}
		} else {
			_local.options = {
				'async': options.async || true,
				'method': (options.method || 'get').toLowerCase(),
				'location': options.location,
				'args': options.args || '',
				'onError': options.onError,
				'dataArrival': options.dataArrival,
				'callback': options.callback
			}
		}

		_local.fn.createXHR();/*creando el objeto xhr*/
		/*declaramos las variables para las cadenas de variables a enviar según el método utilizado*/
		_local.options.get = '';
		_local.options.post = '';

		var serializedPairs = [];
		if (_local.options.args && typeof _local.options.args === 'object') {
			for (var keyName in _local.options.args) {
				if (Object.prototype.hasOwnProperty.call(_local.options.args, keyName)) {
					serializedPairs.push(
						encodeURIComponent(keyName) + '=' + encodeURIComponent(_local.options.args[keyName])
					);
				}
			}
		}
		serializedPairs.push('noCache=' + encodeURIComponent(_local.fn.noCache()));
		var queryString = serializedPairs.join('&');

		/*armamos una cadena de variables dependiendo del método a utilizar*/
		if (_local.options.method === 'get') {
			var separator = (_local.options.location.indexOf('?') !== -1) ? '&' : '?';
			_local.options.get = separator + queryString;
		} else {
			_local.options.post = queryString;
		}
		/*si el objeto xhr se creó satisfactoriamente*/
		if (_local.xhr) {
			/*configuramos la petición*/
			_local.xhr.open(_local.options.method, _local.options.location + _local.options.get, _local.options.async);
			/*preparamos la conexión*/
			_local.xhr.onreadystatechange = function () {
				/*Datos completos*/
				if (_local.xhr.readyState === 4) {
					/*la petición se procesó correctamente*/
					if (_local.xhr.status === 200) {
						if (typeof options === 'string') {
							if (typeof callback === 'function') {
								callback.call(_local.xhr.responseText, _local.xhr.responseText);
							}
						} else {
							if (typeof _local.options.dataArrival === 'function') {
								_local.options.dataArrival.call(_local.xhr.responseText, _local.xhr.responseText);
							}
						}
					} else { /*si la petición no se procesó correctamente*/
						_local.options.errNumber = _local.xhr.status;
						if (typeof _local.options.onError === 'function') {
							_local.options.onError.call(_local.options.errNumber, _local.options.errNumber);
						}
					}
					/*si existe un callback*/
					if (typeof _local.options.callback === 'function') {
						_local.options.callback();
					}
				}
			}

			_local.xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
			_local.xhr.send(_local.options.post);
		}
	};

	genesys.ajax.history = genesys.ajax.prototype = function (history, fn) {
		var _private = {
			init: function () {
				window.addEventListener('hashchange', function () {
					_private.history(window.location.hash);
				});
			},

			history: function (hash) {
				var fileNofound = true;
				/* verificamos si el hash existe o está vacio y si default es una función*/
				if (((!hash) || (hash === '#/')) && (genesys.isFunction(history.default))) {
					_root.hvars = undefined;
					history.default.call(history);
					if (genesys.isFunction(fn)) {
						fn();
					}
				} else {
					// obtenemos el hash
					var index = hash.substring(2, hash.length);
					for (var key in history) {
						if (Object.prototype.hasOwnProperty.call(history, key) && key == index) {
							fileNofound = false;
							var routeVars = (_root.hvars !== undefined) ? _root.hvars : _private[key];
							_private[key] = routeVars;
							_root.hvars = undefined;
							_root.vars = undefined;
							history[key].call(history, _private[key]);
							if (genesys.isFunction(fn)) {
								fn();
							}
							break;
						}
					}
					// si ninguna ruta coincidió, ejecutamos fileNoFound (si está definida).
					// No se ejecuta cuando el hash está vacío o es '#/', ese caso lo cubre default.
					if ((fileNofound) && (hash) && (hash !== '#/') && (genesys.isFunction(history.fileNoFound))) {
						_root.hvars = undefined;
						history.fileNoFound.call(history);
					}
				}
			}
		}
		if (_root.history === undefined) {
			_root.history = true;
			_private.init();
			_private.history(window.location.hash);
		}
	}

	genesys.ajax.history.go = genesys.ajax.history.prototype = function (hash, options) {
		if (options) {
			_root.hvars = options;
		}
		if (!hash) {
			window.location.hash = '/';
		} else {
			window.location.hash = '/' + hash;
		}
	}

	genesys.ajax.history.remove = genesys.ajax.history.prototype = function (hash) {
		window.location.hash = '';
	}

	genesys.ajax.history.replace = genesys.ajax.history.prototype = function (hash) {
		if (hash.indexOf('#') !== -1) {
			window.location.replace(hash);
		} else {
			window.location.replace('#/' + hash);
		}
	}

	genesys.tracking = function (el, fn) {
		for (var x in el) {
			el.genesysWatcher(x, function (id, old, nw) {
				if (genesys.isFunction(fn)) {
					fn();
				}
				return nw;
			})
		}
		if (genesys.isFunction(fn)) {
			fn();
		}
		return el;
	}

	genesys.fn.extend({
		parent: function () {
			var els = _root.getElements(this.context);
			return els.length ? genesys(els[0].parentNode) : this;
		},
		prevSibling: function () {
			var els = _root.getElements(this.context);
			if (!els.length) {
				return this;
			}
			var prevSibling = genesys.prevSibling(els[0]);
			var nxt;
			while (prevSibling && !prevSibling.tagName) {
				nxt = genesys.prevSibling(prevSibling);
				prevSibling = nxt;
			}
			return prevSibling ? genesys(prevSibling) : this;
		},

		nextSibling: function () {
			var els = _root.getElements(this.context);
			if (!els.length) {
				return this;
			}
			var nextSibling = genesys.nextSibling(els[0]);
			var nxt;
			while (nextSibling && !nextSibling.tagName) {
				nxt = genesys.nextSibling(nextSibling);
				nextSibling = nxt;
			}
			return nextSibling ? genesys(nextSibling) : this;
		},

		child: function () {
			var els = _root.getElements(this.context);
			if (!els.length) {
				return this;
			}
			var child = genesys.child(els[0]);
			var nxt;
			while (child && !child.tagName) {
				nxt = genesys.nextSibling(child);
				child = nxt;
			}
			return child ? genesys(child) : this;
		}
	});

	genesys.extend({
		prevSibling: function (element) {
			return element ? element.previousSibling : null;
		},

		nextSibling: function (element) {
			return element ? element.nextSibling : null;
		},

		child: function (element) {
			return element ? element.childNodes[0] : null;
		}
	});

	// notificaciones 
	genesys.extend({
		notify: function (options) {
			var directives = {};
			/* si options es un objeto, se está utilizando el formato JSON, entonces establecemos 
			los valores correspondientes y seteamos los que no estan definidos*/
			if (genesys.isObject(options)) {
				directives = {
					title: options.title,
					msg: options.msg,
					icon: options.icon,
					show: options.show || undefined,
					permission: options.permission || undefined,
					click: options.click || undefined,
					close: options.close || undefined,
					error: options.error || undefined
				}
			} else {
				/* si notify tiene valores string, entonces seteamos los valores correspondientes
				en este caso no se puede utilizar los eventos*/
				arguments[0] !== undefined ? directives.title = arguments[0] : directives = false;
				arguments[1] !== undefined ? directives.msg = arguments[1] : directives = false;
				arguments[2] !== undefined ? directives.icon = arguments[2] : directives.icon = undefined;
			}
			/*si directives es un objeto, entonces tenemos los valores necesarios para mostrar una notificacion */
			if (genesys.isObject(directives)) {
				// validamos que el objeto Notification este disponible
				if (window.Notification) {
					var notifyCtx = (this && this.context) ? this.context : window;
					// solicitamos el permiso
					Notification.requestPermission().then(function (permission) {
						if (genesys.isFunction(directives.permission)) {
							directives.permission.call(notifyCtx, permission);
						};
						// si el permiso es autorizado
						if (permission == "granted") {
							directives.tooltip = new Notification(directives.title, {
								body: directives.msg,
								icon: directives.icon
							})
							// ejecutamos la funcion show si disponible
							if (genesys.isFunction(directives.show)) {
								directives.tooltip.onshow = function () {
									directives.show.call(notifyCtx, this);
								}
							}
							// ejecutamos la funcion click si disponible
							if (genesys.isFunction(directives.click)) {
								directives.tooltip.onclick = function () {
									directives.click.call(notifyCtx, this);
								}
							}
							// ejecutamos la funcion close si disponible
							if (genesys.isFunction(directives.close)) {
								directives.tooltip.onclose = function () {
									directives.close.call(notifyCtx, this);
								}
							}
							// ejecutamos la funcion error si disponible
							if (genesys.isFunction(directives.error)) {
								directives.tooltip.onerror = function (e) {
									directives.error.call(notifyCtx, e);
								}
							}
						};
					});
				}
			}
		}
	});

	function genesysExeption(err) {
		var error;
		switch (err) {
			case "001":
				error = "genesys requiere un selector -> genesys(selector) || _$(selector)";
				break;
			case "002":
				error = "genesys requiere un selector válido -> genesys(selector) || _$(selector)";
				break;
			case "003":
				error = "no se especificó comodín para el selector -> # || .";
				break;
			case "004":
				error = 'event requiere 2 argumentos -> genesys.event(handler, function())';
				break;
			case "005":
				error = 'el selector se estableció de forma incorrecta para ejecutar el método -> _$(?) || genesys(?)'
				break;
		}
		throw ('Error: ' + error);
	}

	window._$ = window.genesys = genesys;

})(window);

(function () {
	if (!Object.prototype.genesysWatcher) {
		Object.defineProperty(Object.prototype,
			"genesysWatcher", {
			enumerable: false,
			configurable: true,
			writable: false,
			value: function (prop, handler) {
				var nw = this[prop];
				var old = nw;

				var getter = function () {
					return nw;
				};

				var setter = function (val) {
					nw = val;
					var cur = handler.call(this, prop, old, nw);
					return cur;
				};

				if (delete this[prop]) {
					Object.defineProperty(this, prop, {
						get: getter,
						set: setter,
						enumerable: true,
						configurable: true
					});
				}
			}
		});
	}
})();