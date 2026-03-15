/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./context/CheckoutContext.js":
/*!************************************!*\
  !*** ./context/CheckoutContext.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   CheckoutProvider: () => (/* binding */ CheckoutProvider),\n/* harmony export */   useCheckout: () => (/* binding */ useCheckout)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);\n// context/CheckoutContext.js\n\n\nconst CheckoutContext = /*#__PURE__*/ (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);\nfunction CheckoutProvider({ children, initialCart }) {\n    const [cart, setCart] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(initialCart);\n    const [shippingAddress, setShippingAddress] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);\n    const [step, setStep] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(1); // 1=cart, 2=address, 3=payment, 4=success\n    // Cart helpers\n    const updateQuantity = (productId, delta)=>{\n        setCart((prev)=>({\n                ...prev,\n                cartItems: prev.cartItems.map((item)=>item.product_id === productId ? {\n                        ...item,\n                        quantity: Math.max(0, item.quantity + delta)\n                    } : item).filter((item)=>item.quantity > 0)\n            }));\n    };\n    const removeItem = (productId)=>{\n        setCart((prev)=>({\n                ...prev,\n                cartItems: prev.cartItems.filter((item)=>item.product_id !== productId)\n            }));\n    };\n    // Derived totals\n    const subtotal = cart.cartItems.reduce((sum, item)=>sum + item.product_price * item.quantity, 0);\n    const grandTotal = subtotal + cart.shipping_fee - cart.discount_applied;\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(CheckoutContext.Provider, {\n        value: {\n            cart,\n            shippingAddress,\n            setShippingAddress,\n            step,\n            setStep,\n            updateQuantity,\n            removeItem,\n            subtotal,\n            grandTotal\n        },\n        children: children\n    }, void 0, false, {\n        fileName: \"C:\\\\Users\\\\91884\\\\Favorites\\\\OneDrive\\\\Desktop\\\\ecoyaan-checkout\\\\ecoyaan-checkout\\\\context\\\\CheckoutContext.js\",\n        lineNumber: 40,\n        columnNumber: 5\n    }, this);\n}\nfunction useCheckout() {\n    const ctx = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CheckoutContext);\n    if (!ctx) throw new Error(\"useCheckout must be used within CheckoutProvider\");\n    return ctx;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9jb250ZXh0L0NoZWNrb3V0Q29udGV4dC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBQSw2QkFBNkI7O0FBQytCO0FBRTVELE1BQU1HLGdDQUFrQkgsb0RBQWFBLENBQUM7QUFFL0IsU0FBU0ksaUJBQWlCLEVBQUVDLFFBQVEsRUFBRUMsV0FBVyxFQUFFO0lBQ3hELE1BQU0sQ0FBQ0MsTUFBTUMsUUFBUSxHQUFHTiwrQ0FBUUEsQ0FBQ0k7SUFDakMsTUFBTSxDQUFDRyxpQkFBaUJDLG1CQUFtQixHQUFHUiwrQ0FBUUEsQ0FBQztJQUN2RCxNQUFNLENBQUNTLE1BQU1DLFFBQVEsR0FBR1YsK0NBQVFBLENBQUMsSUFBSSwwQ0FBMEM7SUFFL0UsZUFBZTtJQUNmLE1BQU1XLGlCQUFpQixDQUFDQyxXQUFXQztRQUNqQ1AsUUFBUSxDQUFDUSxPQUFVO2dCQUNqQixHQUFHQSxJQUFJO2dCQUNQQyxXQUFXRCxLQUFLQyxTQUFTLENBQ3RCQyxHQUFHLENBQUMsQ0FBQ0MsT0FDSkEsS0FBS0MsVUFBVSxLQUFLTixZQUNoQjt3QkFBRSxHQUFHSyxJQUFJO3dCQUFFRSxVQUFVQyxLQUFLQyxHQUFHLENBQUMsR0FBR0osS0FBS0UsUUFBUSxHQUFHTjtvQkFBTyxJQUN4REksTUFFTEssTUFBTSxDQUFDLENBQUNMLE9BQVNBLEtBQUtFLFFBQVEsR0FBRztZQUN0QztJQUNGO0lBRUEsTUFBTUksYUFBYSxDQUFDWDtRQUNsQk4sUUFBUSxDQUFDUSxPQUFVO2dCQUNqQixHQUFHQSxJQUFJO2dCQUNQQyxXQUFXRCxLQUFLQyxTQUFTLENBQUNPLE1BQU0sQ0FBQyxDQUFDTCxPQUFTQSxLQUFLQyxVQUFVLEtBQUtOO1lBQ2pFO0lBQ0Y7SUFFQSxpQkFBaUI7SUFDakIsTUFBTVksV0FBV25CLEtBQUtVLFNBQVMsQ0FBQ1UsTUFBTSxDQUNwQyxDQUFDQyxLQUFLVCxPQUFTUyxNQUFNVCxLQUFLVSxhQUFhLEdBQUdWLEtBQUtFLFFBQVEsRUFDdkQ7SUFFRixNQUFNUyxhQUFhSixXQUFXbkIsS0FBS3dCLFlBQVksR0FBR3hCLEtBQUt5QixnQkFBZ0I7SUFFdkUscUJBQ0UsOERBQUM3QixnQkFBZ0I4QixRQUFRO1FBQ3ZCQyxPQUFPO1lBQ0wzQjtZQUNBRTtZQUNBQztZQUNBQztZQUNBQztZQUNBQztZQUNBWTtZQUNBQztZQUNBSTtRQUNGO2tCQUVDekI7Ozs7OztBQUdQO0FBRU8sU0FBUzhCO0lBQ2QsTUFBTUMsTUFBTW5DLGlEQUFVQSxDQUFDRTtJQUN2QixJQUFJLENBQUNpQyxLQUFLLE1BQU0sSUFBSUMsTUFBTTtJQUMxQixPQUFPRDtBQUNUIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZWNveWFhbi1jaGVja291dC8uL2NvbnRleHQvQ2hlY2tvdXRDb250ZXh0LmpzPzlhOTciXSwic291cmNlc0NvbnRlbnQiOlsiLy8gY29udGV4dC9DaGVja291dENvbnRleHQuanNcbmltcG9ydCB7IGNyZWF0ZUNvbnRleHQsIHVzZUNvbnRleHQsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnO1xuXG5jb25zdCBDaGVja291dENvbnRleHQgPSBjcmVhdGVDb250ZXh0KG51bGwpO1xuXG5leHBvcnQgZnVuY3Rpb24gQ2hlY2tvdXRQcm92aWRlcih7IGNoaWxkcmVuLCBpbml0aWFsQ2FydCB9KSB7XG4gIGNvbnN0IFtjYXJ0LCBzZXRDYXJ0XSA9IHVzZVN0YXRlKGluaXRpYWxDYXJ0KTtcbiAgY29uc3QgW3NoaXBwaW5nQWRkcmVzcywgc2V0U2hpcHBpbmdBZGRyZXNzXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbc3RlcCwgc2V0U3RlcF0gPSB1c2VTdGF0ZSgxKTsgLy8gMT1jYXJ0LCAyPWFkZHJlc3MsIDM9cGF5bWVudCwgND1zdWNjZXNzXG5cbiAgLy8gQ2FydCBoZWxwZXJzXG4gIGNvbnN0IHVwZGF0ZVF1YW50aXR5ID0gKHByb2R1Y3RJZCwgZGVsdGEpID0+IHtcbiAgICBzZXRDYXJ0KChwcmV2KSA9PiAoe1xuICAgICAgLi4ucHJldixcbiAgICAgIGNhcnRJdGVtczogcHJldi5jYXJ0SXRlbXNcbiAgICAgICAgLm1hcCgoaXRlbSkgPT5cbiAgICAgICAgICBpdGVtLnByb2R1Y3RfaWQgPT09IHByb2R1Y3RJZFxuICAgICAgICAgICAgPyB7IC4uLml0ZW0sIHF1YW50aXR5OiBNYXRoLm1heCgwLCBpdGVtLnF1YW50aXR5ICsgZGVsdGEpIH1cbiAgICAgICAgICAgIDogaXRlbVxuICAgICAgICApXG4gICAgICAgIC5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0ucXVhbnRpdHkgPiAwKSxcbiAgICB9KSk7XG4gIH07XG5cbiAgY29uc3QgcmVtb3ZlSXRlbSA9IChwcm9kdWN0SWQpID0+IHtcbiAgICBzZXRDYXJ0KChwcmV2KSA9PiAoe1xuICAgICAgLi4ucHJldixcbiAgICAgIGNhcnRJdGVtczogcHJldi5jYXJ0SXRlbXMuZmlsdGVyKChpdGVtKSA9PiBpdGVtLnByb2R1Y3RfaWQgIT09IHByb2R1Y3RJZCksXG4gICAgfSkpO1xuICB9O1xuXG4gIC8vIERlcml2ZWQgdG90YWxzXG4gIGNvbnN0IHN1YnRvdGFsID0gY2FydC5jYXJ0SXRlbXMucmVkdWNlKFxuICAgIChzdW0sIGl0ZW0pID0+IHN1bSArIGl0ZW0ucHJvZHVjdF9wcmljZSAqIGl0ZW0ucXVhbnRpdHksXG4gICAgMFxuICApO1xuICBjb25zdCBncmFuZFRvdGFsID0gc3VidG90YWwgKyBjYXJ0LnNoaXBwaW5nX2ZlZSAtIGNhcnQuZGlzY291bnRfYXBwbGllZDtcblxuICByZXR1cm4gKFxuICAgIDxDaGVja291dENvbnRleHQuUHJvdmlkZXJcbiAgICAgIHZhbHVlPXt7XG4gICAgICAgIGNhcnQsXG4gICAgICAgIHNoaXBwaW5nQWRkcmVzcyxcbiAgICAgICAgc2V0U2hpcHBpbmdBZGRyZXNzLFxuICAgICAgICBzdGVwLFxuICAgICAgICBzZXRTdGVwLFxuICAgICAgICB1cGRhdGVRdWFudGl0eSxcbiAgICAgICAgcmVtb3ZlSXRlbSxcbiAgICAgICAgc3VidG90YWwsXG4gICAgICAgIGdyYW5kVG90YWwsXG4gICAgICB9fVxuICAgID5cbiAgICAgIHtjaGlsZHJlbn1cbiAgICA8L0NoZWNrb3V0Q29udGV4dC5Qcm92aWRlcj5cbiAgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVzZUNoZWNrb3V0KCkge1xuICBjb25zdCBjdHggPSB1c2VDb250ZXh0KENoZWNrb3V0Q29udGV4dCk7XG4gIGlmICghY3R4KSB0aHJvdyBuZXcgRXJyb3IoJ3VzZUNoZWNrb3V0IG11c3QgYmUgdXNlZCB3aXRoaW4gQ2hlY2tvdXRQcm92aWRlcicpO1xuICByZXR1cm4gY3R4O1xufVxuIl0sIm5hbWVzIjpbImNyZWF0ZUNvbnRleHQiLCJ1c2VDb250ZXh0IiwidXNlU3RhdGUiLCJDaGVja291dENvbnRleHQiLCJDaGVja291dFByb3ZpZGVyIiwiY2hpbGRyZW4iLCJpbml0aWFsQ2FydCIsImNhcnQiLCJzZXRDYXJ0Iiwic2hpcHBpbmdBZGRyZXNzIiwic2V0U2hpcHBpbmdBZGRyZXNzIiwic3RlcCIsInNldFN0ZXAiLCJ1cGRhdGVRdWFudGl0eSIsInByb2R1Y3RJZCIsImRlbHRhIiwicHJldiIsImNhcnRJdGVtcyIsIm1hcCIsIml0ZW0iLCJwcm9kdWN0X2lkIiwicXVhbnRpdHkiLCJNYXRoIiwibWF4IiwiZmlsdGVyIiwicmVtb3ZlSXRlbSIsInN1YnRvdGFsIiwicmVkdWNlIiwic3VtIiwicHJvZHVjdF9wcmljZSIsImdyYW5kVG90YWwiLCJzaGlwcGluZ19mZWUiLCJkaXNjb3VudF9hcHBsaWVkIiwiUHJvdmlkZXIiLCJ2YWx1ZSIsInVzZUNoZWNrb3V0IiwiY3R4IiwiRXJyb3IiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./context/CheckoutContext.js\n");

/***/ }),

/***/ "./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ App)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styles/globals.css */ \"./styles/globals.css\");\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _context_CheckoutContext__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../context/CheckoutContext */ \"./context/CheckoutContext.js\");\n// pages/_app.js\n\n\n\nfunction App({ Component, pageProps }) {\n    const { cartData, ...rest } = pageProps;\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_context_CheckoutContext__WEBPACK_IMPORTED_MODULE_2__.CheckoutProvider, {\n        initialCart: cartData || {\n            cartItems: [],\n            shipping_fee: 50,\n            discount_applied: 0\n        },\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n            ...rest\n        }, void 0, false, {\n            fileName: \"C:\\\\Users\\\\91884\\\\Favorites\\\\OneDrive\\\\Desktop\\\\ecoyaan-checkout\\\\ecoyaan-checkout\\\\pages\\\\_app.js\",\n            lineNumber: 10,\n            columnNumber: 7\n        }, this)\n    }, void 0, false, {\n        fileName: \"C:\\\\Users\\\\91884\\\\Favorites\\\\OneDrive\\\\Desktop\\\\ecoyaan-checkout\\\\ecoyaan-checkout\\\\pages\\\\_app.js\",\n        lineNumber: 9,\n        columnNumber: 5\n    }, this);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9fYXBwLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUFBLGdCQUFnQjs7QUFDZTtBQUMrQjtBQUUvQyxTQUFTQyxJQUFJLEVBQUVDLFNBQVMsRUFBRUMsU0FBUyxFQUFFO0lBQ2xELE1BQU0sRUFBRUMsUUFBUSxFQUFFLEdBQUdDLE1BQU0sR0FBR0Y7SUFFOUIscUJBQ0UsOERBQUNILHNFQUFnQkE7UUFBQ00sYUFBYUYsWUFBWTtZQUFFRyxXQUFXLEVBQUU7WUFBRUMsY0FBYztZQUFJQyxrQkFBa0I7UUFBRTtrQkFDaEcsNEVBQUNQO1lBQVcsR0FBR0csSUFBSTs7Ozs7Ozs7Ozs7QUFHekIiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9lY295YWFuLWNoZWNrb3V0Ly4vcGFnZXMvX2FwcC5qcz9lMGFkIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIHBhZ2VzL19hcHAuanNcbmltcG9ydCAnLi4vc3R5bGVzL2dsb2JhbHMuY3NzJztcbmltcG9ydCB7IENoZWNrb3V0UHJvdmlkZXIgfSBmcm9tICcuLi9jb250ZXh0L0NoZWNrb3V0Q29udGV4dCc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEFwcCh7IENvbXBvbmVudCwgcGFnZVByb3BzIH0pIHtcbiAgY29uc3QgeyBjYXJ0RGF0YSwgLi4ucmVzdCB9ID0gcGFnZVByb3BzO1xuXG4gIHJldHVybiAoXG4gICAgPENoZWNrb3V0UHJvdmlkZXIgaW5pdGlhbENhcnQ9e2NhcnREYXRhIHx8IHsgY2FydEl0ZW1zOiBbXSwgc2hpcHBpbmdfZmVlOiA1MCwgZGlzY291bnRfYXBwbGllZDogMCB9fT5cbiAgICAgIDxDb21wb25lbnQgey4uLnJlc3R9IC8+XG4gICAgPC9DaGVja291dFByb3ZpZGVyPlxuICApO1xufVxuIl0sIm5hbWVzIjpbIkNoZWNrb3V0UHJvdmlkZXIiLCJBcHAiLCJDb21wb25lbnQiLCJwYWdlUHJvcHMiLCJjYXJ0RGF0YSIsInJlc3QiLCJpbml0aWFsQ2FydCIsImNhcnRJdGVtcyIsInNoaXBwaW5nX2ZlZSIsImRpc2NvdW50X2FwcGxpZWQiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./pages/_app.js\n");

/***/ }),

/***/ "./styles/globals.css":
/*!****************************!*\
  !*** ./styles/globals.css ***!
  \****************************/
/***/ (() => {



/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("./pages/_app.js"));
module.exports = __webpack_exports__;

})();