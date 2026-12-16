-        transform-origin: center 65%;
+        color: #f4f4f6;
+        filter: drop-shadow(0 12px 32px rgba(225, 29, 46, 0.28));
+        transform-origin: center;
         animation:
-          harborBootBob 2400ms ease-in-out infinite,
+          harborBootBob 2400ms cubic-bezier(0.22, 1, 0.36, 1) infinite,
           harborBootGlow 2400ms ease-in-out infinite;
       }
+      .havoc-boot-wordmark {
+        font-family: "Cabinet Grotesk", "Plus Jakarta Sans", system-ui, sans-serif;
+        font-size: 15px;
+        letter-spacing: 0.26em;
+        font-weight: 700;
+        color: #f4f4f6;
+        opacity: 0.88;
+      }
+      .havoc-boot-wordmark span {
+        color: #e11d2e;
+        margin-left: 6px;
+      }
       @keyframes harborBootBob {
-        0% {
-          transform: translateY(0) rotate(-2deg) scale(0.98);
-        }
-        25% {
-          transform: translateY(-3px) rotate(0deg) scale(1);
+        0%,
+        100% {
+          transform: translateY(0) scale(0.98);
         }
         50% {
-          transform: translateY(0) rotate(2deg) scale(1.02);
-        }
-        75% {
-          transform: translateY(-3px) rotate(0deg) scale(1);
-        }
-        100% {
-          transform: translateY(0) rotate(-2deg) scale(0.98);
+          transform: translateY(-2px) scale(1.02);
         }
       }
       @keyframes harborBootGlow {
@@ -157,19 +164,18 @@
   </head>
   <body>
     <div id="harbor-boot">
-      <svg viewBox="0 0 700 642.88" fill="currentColor" aria-hidden="true">
-        <g transform="matrix(0.13333333,0,0,-0.13333333,0,642.88)">
-          <path
-            d="m 72.0781,1534.27 c 0,0 1127.5819,922.03 1526.9319,2636.89 0,0 463.95,-1274.4 17.61,-2625.15 L 72.0781,1534.27"
-          />
-          <path
-            d="M 3975.59,2945.05 2812.18,2222.26 c -36.68,-22.79 -84.13,3.59 -84.13,46.78 v 1391.45 c 0,42.35 45.8,68.85 82.51,47.75 l 1163
.41,-668.68 c 36.11,-20.75 37,-72.53 1.62,-94.51 z M 2021.85,4821.57 V 1438.84 l 2818.94,416.96 c 0,0 252.54,2501.82 -2818.94,2965.77"
-          />
-          <path
-            d="m 615.313,4.40234 c 0,0 -364.817,308.39866 -604.4224,706.25766 -28.3125,47.012 1.4922,107.77 55.8555,115.281 L 5090.13,1520.
12 c 57.31,7.92 102.66,-47.69 82.95,-102.09 C 5065.81,1122 4746.77,351.742 4222.68,0 L 615.313,4.40234"
-          />
-        </g>
+      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
+        <path
+          fill="currentColor"
+          d="M11 10H22V54H11C9.89543 54 9 53.1046 9 52V12C9 10.8954 9.89543 10 11 10Z"
+        />
+        <path
+          fill="currentColor"
+          d="M42 10H53C54.1046 10 55 10.8954 55 12V52C55 53.1046 54.1046 54 53 54H42V10Z"
+        />
+        <path fill="#e11d2e" d="M22 22.5L42 30.2V33.8L22 41.5V22.5Z" />
       </svg>
+      <div class="havoc-boot-wordmark" aria-hidden="true">HAVOC<span>CINE</span></div>
     </div>
     <div id="root" inert data-startup-hidden></div>
     <script>
diff --git a/src-tauri/tauri.conf.json b/src-tauri/tauri.conf.json
index 7d7e9d09e..4f3997a07 100644
--- a/src-tauri/tauri.conf.json
+++ b/src-tauri/tauri.conf.json
@@ -1,6 +1,6 @@
 {
   "$schema": "https://schema.tauri.app/config/2",
-  "productName": "Harbor",
+  "productName": "HAVOC CINE",
   "version": "1.0.4",
   "identifier": "app.harbor",
   "build": {
@@ -13,7 +13,7 @@
     "windows": [
       {
         "label": "main",
-        "title": "Harbor",
+        "title": "HAVOC CINE",
         "width": 1280,
         "height": 800,
         "minWidth": 960,
diff --git a/src/assets/harbor-logo-test.svg b/src/assets/harbor-logo-test.svg
index 2045e85ae..dfde7f48c 100644
--- a/src/assets/harbor-logo-test.svg
+++ b/src/assets/harbor-logo-test.svg
@@ -1,74 +1,5 @@
-<?xml version="1.0" encoding="UTF-8" standalone="no"?>
-<!-- Created with Inkscape (http://www.inkscape.org/) -->
-
-<svg
-   version="1.1"
-   id="svg1"
-   width="700"
-   height="642.88"
-   viewBox="0 0 700 642.88"
-   sodipodi:docname="EPS.eps"
-   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
-   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
-   xmlns="http://www.w3.org/2000/svg"
-   xmlns:svg="http://www.w3.org/2000/svg">
-  <defs
-     id="defs1" />
-  <sodipodi:namedview
-     id="namedview1"
-     pagecolor="#ffffff"
-     bordercolor="#000000"
-     borderopacity="0.25"
-     inkscape:showpageshadow="2"
-     inkscape:pageopacity="0.0"
-     inkscape:pagecheckerboard="0"
-     inkscape:deskcolor="#d1d1d1">
-    <inkscape:page
-       x="0"
-       y="0"
-       inkscape:label="1"
-       id="page1"
-       width="1897.3733"
-       height="642.88"
-       margin="0"
-       bleed="0" />
-  </sodipodi:namedview>
-  <g
-     id="g1"
-     inkscape:groupmode="layer"
-     inkscape:label="1">
-    <g
-       id="group-R5">
-      <path
-         id="path2"
-         d="m 9124.66,1534.27 c 0,0 1127.54,922.03 1526.94,2636.89 0,0 463.9,-1274.4 17.6,-2625.15 l -1544.54,-11.74"
-         style="fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none"
-         transform="matrix(0.13333333,0,0,-0.13333333,0,642.88)" />
-      <path
-         id="path3"
-         d="m 13028.2,2945.05 -1163.4,-722.79 c -36.7,-22.79 -84.2,3.59 -84.2,46.78 v 1391.45 c 0,42.35 45.8,68.85 82.5,47.75 l 1163.5,-668
.68 c 36.1,-20.75 37,-72.53 1.6,-94.51 z M 11074.4,4821.57 V 1438.84 l 2819,416.96 c 0,0 252.5,2501.82 -2819,2965.77"
-         style="fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none"
-         transform="matrix(0.13333333,0,0,-0.13333333,0,642.88)" />
-      <path
-         id="path4"
-         d="m 9667.9,4.40234 c 0,0 -364.82,308.39866 -604.43,706.25766 -28.31,47.012 1.5,107.77 55.86,115.281 l 5023.37,694.179 c 57.3,7.92
 102.7,-47.69 83,-102.09 C 14118.4,1122 13799.4,351.742 13275.3,0 L 9667.9,4.40234"
-         style="fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none"
-         transform="matrix(0.13333333,0,0,-0.13333333,0,642.88)" />
-      <path
-         id="path5"
-         d="m 72.0781,1534.27 c 0,0 1127.5819,922.03 1526.9319,2636.89 0,0 463.95,-1274.4 17.61,-2625.15 L 72.0781,1534.27"
-         style="fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none"
-         transform="matrix(0.13333333,0,0,-0.13333333,0,642.88)" />
-      <path
-         id="path6"
-         d="M 3975.59,2945.05 2812.18,2222.26 c -36.68,-22.79 -84.13,3.59 -84.13,46.78 v 1391.45 c 0,42.35 45.8,68.85 82.51,47.75 l 1163.41
,-668.68 c 36.11,-20.75 37,-72.53 1.62,-94.51 z M 2021.85,4821.57 V 1438.84 l 2818.94,416.96 c 0,0 252.54,2501.82 -2818.94,2965.77"
-         style="fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none"
-         transform="matrix(0.13333333,0,0,-0.13333333,0,642.88)" />
-      <path
-         id="path7"
-         d="m 615.313,4.40234 c 0,0 -364.817,308.39866 -604.4224,706.25766 -28.3125,47.012 1.4922,107.77 55.8555,115.281 L 5090.13,1520.12 
c 57.31,7.92 102.66,-47.69 82.95,-102.09 C 5065.81,1122 4746.77,351.742 4222.68,0 L 615.313,4.40234"
-         style="fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none"
-         transform="matrix(0.13333333,0,0,-0.13333333,0,642.88)" />
-    </g>
-  </g>
-</svg>
+<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
+  <path fill="#f4f4f6" d="M11 10H22V54H11C9.89543 54 9 53.1046 9 52V12C9 10.8954 9.89543 10 11 10Z"/>
+  <path fill="#f4f4f6" d="M42 10H53C54.1046 10 55 10.8954 55 12V52C55 53.1046 54.1046 54 53 54H42V10Z"/>
+  <path fill="#e11d2e" d="M22 22.5L42 30.2V33.8L22 41.5V22.5Z"/>
+</svg>
\ No newline at end of file
diff --git a/src/assets/harbor-wordmark.svg b/src/assets/harbor-wordmark.svg
index 64a52c611..739b37b09 100644
--- a/src/assets/harbor-wordmark.svg
+++ b/src/assets/harbor-wordmark.svg
@@ -1,24 +1,9 @@
-<?xml version="1.0" encoding="UTF-8"?>
-<svg id="Layer_2" data-name="Layer 2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1557.96 356.75">
-  <defs>
-    <style>
-      .cls-1 {
-        fill: #f3f3f3;
-      }
-    </style>
-  </defs>
-  <g id="Layer_1-2" data-name="Layer 1">
-    <g>
-      <path class="cls-1" d="M572.23,243.33v14.62c2.15.72,4.3,1.55,6.46,2.43l3.8-13.07c-3.2-1.44-6.62-2.76-10.26-3.97M572.23,243.33v14.62c2
.15.72,4.3,1.55,6.46,2.43l3.8-13.07c-3.2-1.44-6.62-2.76-10.26-3.97"/>
-      <path class="cls-1" d="M656.85,324.53c0,4.58-1.6,9.32-4.8,14.12-3.14,4.86-7.72,8.94-13.73,12.25-6.07,3.31-13.57,4.96-22.62,4.96-12.47
,0-22.34-2.92-29.57-8.88-4.25-3.55-7.27-8.05-9.01-13.51-.94-2.95-4.71-3.82-7.06-1.81-6.3,5.38-13.37,9.91-21.22,13.66-14.79,7.01-30.51,10.54-
47.17,10.54-20.08,0-36.52-4.91-49.15-14.84-12.69-9.87-19.03-23.22-19.03-39.99,0-18.87,8.44-34.31,25.32-46.34,16.88-12.02,40.16-18.09,69.95-1
8.09,10.76,0,20.68.99,29.73,2.98,4.85,1.05,9.43,2.32,13.74,3.75v14.62c-4.58-1.66-9.21-3.15-13.9-4.36-6.84-1.82-14.45-2.7-22.67-2.7-15.67,0-2
7.97,3.7-36.79,11.14-8.88,7.45-13.35,17.65-13.35,30.67s3.64,22.62,10.81,29.35c7.23,6.73,16.44,10.1,27.69,10.1,10.59,0,20.85-2.43,30.67-7.28l
.19-.1c10.62-5.19,17.35-15.98,17.35-27.8v-39.02c2.15.72,4.3,1.54,6.45,2.43l3.81-13.07c-3.2-1.44-6.62-2.76-10.26-3.97v-64.21c0-13.62-3.42-24.
05-10.32-31.33-6.9-7.28-16.66-10.92-29.35-10.92-12.02,0-21.07,2.43-27.09,7.34-6.01,4.91-8.99,10.87-8.99,17.82v18.76c0,7.61-2.54,13.46-7.5,17
.6-5.02,4.13-11.91,6.18-20.8,6.18-7.78,0-13.68-2.04-17.82-6.07-4.14-4.03-6.18-9.38-6.18-16,0-9.88,3.86-19.36,11.53-28.52,7.67-9.21,18.81-16.
82,33.37-22.84,14.57-6.01,32.22-8.99,52.96-8.99,27.09,0,47.22,5.79,60.35,17.43,13.18,11.64,19.75,27.19,19.75,46.67v128.53c0,5.07.99,8.82,2.9
8,11.2,1.99,2.37,4.69,3.53,8.17,3.53,3.97,0,6.79-.88,8.44-2.7,1.66-1.82,3.15-3.64,4.41-5.35.77-.94,1.6-1.76,2.48-2.48.88-.71,1.93-1.1,3.2-1.
1,1.77,0,3.04.6,3.81,1.82.77,1.16,1.22,2.81,1.22,4.85"/>
-      <path class="cls-1" d="M857.07,166.76c0,10.92-2.32,19.2-7.01,24.83-4.63,5.63-10.7,8.44-18.15,8.44s-13.24-2.1-17.32-6.29c-4.14-4.19-6.
18-10.04-6.18-17.49v-8.05c-.17-5.4-1.49-9.38-3.92-12.02-2.48-2.59-6.62-3.92-12.52-3.92-6.78,0-13.46,2.76-19.92,8.22-19.06,16.12-22.94,44.35-
22.31,67.87.54,20.14.19,40.37.19,60.53v28.26c0,4.14.94,7.23,2.76,9.27,1.82,2.1,4.91,3.42,9.37,4.03l21.35,3.14c3.37.44,5.85,1.38,7.5,2.81,1.6
6,1.43,2.48,3.42,2.48,5.96s-.94,4.52-2.81,5.9c-1.93,1.43-4.69,2.15-8.33,2.15h-100.95c-3.7,0-6.35-.72-8.11-2.15-1.76-1.38-2.59-3.37-2.59-5.9,
0-1.93.66-3.59,1.98-5.02,1.38-1.44,3.48-2.48,6.29-3.31l11.2-2.59c3.14-.83,5.52-2.26,7.11-4.41,1.6-2.15,2.38-5.35,2.38-9.71v-34.13c0-16.26,0-
32.52-.02-48.78-.02-16.86-.19-33.72-.33-50.59-.05-6.91.36-12.93-4.74-18.27-3.82-4-9.45-5.87-14.89-6.05-3.2-.11-7.39-.11-9.82-2.59-1.21-1.16-
1.82-2.7-1.82-4.64,0-2.04.72-3.75,2.15-5.08,1.44-1.32,3.86-2.65,7.39-3.92l38.45-13.79c6.35-2.21,11.09-3.69,14.18-4.52,3.09-.77,5.46-1.16,7.2
3-1.16,2.98,0,5.3.94,6.9,2.81,1.55,1.93,2.54,5.19,2.81,9.76l1.46,28.38c.13,2.53,3.52,3.24,4.64.97,4.87-9.98,13.63-25.24,24.24-31.83,11.32-7.
02,22.01-12.02,34.09-12.02,14.4,0,25.6,3.97,33.6,11.91,8,7.89,11.97,18.92,11.97,32.99"/>
-      <path class="cls-1" d="M1557.96,166.76c0,10.92-2.32,19.2-7.01,24.83-4.63,5.63-10.7,8.44-18.15,8.44s-13.24-2.1-17.32-6.29c-4.14-4.19-6
.18-10.04-6.18-17.49v-8.05c-.17-5.4-1.49-9.38-3.92-12.02-2.48-2.59-6.62-3.92-12.53-3.92-6.78,0-13.46,2.76-19.92,8.22-19.06,16.12-22.94,44.35
-22.31,67.87.54,20.14.19,40.37.19,60.53v28.26c0,4.14.94,7.23,2.76,9.27,1.82,2.1,4.91,3.42,9.37,4.03l21.35,3.14c3.37.44,5.85,1.38,7.5,2.81,1.
66,1.43,2.48,3.42,2.48,5.96s-.94,4.52-2.81,5.9c-1.93,1.43-4.69,2.15-8.33,2.15h-100.95c-3.7,0-6.35-.72-8.11-2.15-1.77-1.38-2.59-3.37-2.59-5.9
,0-1.93.66-3.59,1.99-5.02,1.38-1.44,3.47-2.48,6.29-3.31l11.2-2.59c3.14-.83,5.52-2.26,7.11-4.41,1.6-2.15,2.38-5.35,2.38-9.71v-34.13c0-16.26,0
-32.52-.02-48.78-.02-16.86-.19-33.72-.32-50.59-.05-6.91.36-12.93-4.74-18.27-3.82-4-9.45-5.87-14.89-6.05-3.2-.11-7.39-.11-9.82-2.59-1.21-1.16
-1.82-2.7-1.82-4.64,0-2.04.72-3.75,2.15-5.08,1.44-1.32,3.86-2.65,7.39-3.92l38.45-13.79c6.35-2.21,11.09-3.69,14.18-4.52,3.09-.77,5.46-1.16,7.
23-1.16,2.98,0,5.3.94,6.9,2.81,1.55,1.93,2.54,5.19,2.82,9.76l1.41,27.46c.13,2.52,3.5,3.23,4.62.97,5.35-10.88,14.38-23.45,24.31-30.91,10.64-8
,22.01-12.02,34.09-12.02,14.4,0,25.6,3.97,33.6,11.91,8,7.89,11.97,18.92,11.97,32.99"/>
-      <path class="cls-1" d="M926.27,327.84v.11c.06,0,.06-.05.06-.05,0,0-.06,0-.06-.05"/>
-      <path class="cls-1" d="M1092.48,175.92c-8.49-16.88-20.02-30.06-34.7-39.66-14.62-9.6-31.39-14.4-50.25-14.4s-36.63,5.19-52.85,15.45c-6.
56,4.19-12.84,9.04-18.74,14.55-1.58,1.48-4.16.42-4.16-1.75V12.58c0-3.97-1.1-7.06-3.25-9.27-2.1-2.21-5.35-3.31-9.6-3.31-2.21,0-4.85.39-7.94,1
.16-3.09.83-7.28,2.15-12.46,4.08l-39.22,13.73c-3.7,1.27-6.12,2.59-7.5,3.92-1.38,1.38-1.99,3.09-1.99,5.13,0,1.93.61,3.48,1.76,4.63,1.22,1.21,
3.2,1.93,6.07,2.26l15.88.72c2.87.33,4.91,1.32,6.07,2.98,1.16,1.66,1.82,4.3,1.82,7.94v300.92c0,4.99,3.99,9.04,8.97,9.1,8.9.11,19.28.11,27.1.1
6,5.1.04,9.21-4.1,9.17-9.2-.05-5.59-.05-12.47-.09-17.22,0-.85.99-1.24,1.6-.64,4.75,4.67,9.95,8.75,15.59,12.27,14.84,9.27,31.67,13.9,50.48,13
.9,20.58,0,39.28-4.91,56.05-14.84,16.83-9.87,30.12-24,39.99-42.31,9.99-18.26,14.89-39.94,14.89-64.93,0-21.73-4.19-40.99-12.69-57.87M1043.5,2
92.09c-5.74,14.01-13.62,24.49-23.61,31.5-9.99,6.95-21.29,10.43-33.93,10.43s-25.32-3.7-36.74-11.14c-5.46-3.53-9.82-8.33-12.8-13.85-2.98-5.57-
4.64-11.86-4.64-18.31v-95.16c0-14.51,7.28-28.02,19.42-35.91h.05c11.53-7.45,23.72-11.15,36.58-11.15s23.61,3.42,33.26,10.32c9.65,6.9,17.27,17.
05,22.79,30.51,5.57,13.46,8.33,30.29,8.33,50.37s-2.87,38.39-8.72,52.41"/>
-      <path class="cls-1" d="M1242.14,122.11c-23.28,0-43.83,4.96-61.65,14.85-17.82,9.9-31.75,23.68-41.82,41.34-10.05,17.66-15.08,37.98-15.0
8,60.94s5.11,42.29,15.32,59.86c10.22,17.59,24.32,31.45,42.29,41.58,17.98,10.14,38.85,15.2,62.6,15.2s43.83-4.99,61.65-14.97c17.81-9.98,31.76-
23.79,41.81-41.46,10.06-17.65,15.09-37.88,15.09-60.69s-5.11-42.73-15.33-60.23c-10.21-17.49-24.31-31.28-42.29-41.34-17.97-10.06-38.84-15.09-6
2.6-15.09M1225.28,335.21c-13.14-1.9-23.87-7.33-32.19-16.27-8.31-8.95-13.86-20.99-16.63-36.11-2.77-15.13-2.41-32.91,1.07-53.33,3.48-20.59,9.1
9-37.65,17.1-51.2,7.92-13.54,17.5-23.36,28.75-29.45,11.25-6.1,23.68-8.12,37.3-6.06,13.14,1.9,23.87,7.32,32.19,16.27,8.32,8.95,13.86,20.95,16
.63,35.99,2.77,15.05,2.42,32.87-1.07,53.46-3.48,20.43-9.19,37.45-17.1,51.08-7.92,13.62-17.5,23.43-28.75,29.46-11.25,6.02-23.68,8.07-37.3,6.1
7"/>
-      <path class="cls-1" d="M157.75,329.83l-15.47-2.78c-3.43-.93-6.12-2.38-8-4.31-1.86-1.9-2.76-4.32-2.76-7.4v-67.46c0-16.07-10.63-30.2-26
.06-34.66l-31.37-9.07v111.19c0,2.99-.93,5.48-2.75,7.39-1.94,1.94-4.73,3.39-8.19,4.3l-15.4,2.82c-6.64,1.89-10,5.51-10,10.75,0,2.97,1.07,5.4,3
.19,7.2,2.12,1.75,5.29,2.61,9.69,2.61h104.29c4.45,0,7.59-.86,9.6-2.63,2.07-1.82,3.11-4.23,3.11-7.18,0-5.23-3.29-8.85-9.89-10.78"/>
-      <path class="cls-1" d="M259.08,38.41l15.48,2.77c3.6.94,6.32,2.38,8.07,4.29,1.77,1.92,2.67,4.42,2.67,7.42v84.92c0,16.08,10.64,30.22,26
.09,34.67l31.34,9.03V52.89c0-2.98.93-5.47,2.76-7.4,1.88-1.93,4.64-3.38,8.13-4.29l15.45-2.82c6.63-1.9,10-5.52,10-10.76,0-3.16-1.08-5.63-3.21-
7.32-2.09-1.67-5.26-2.49-9.67-2.49h-104.35c-4.3,0-7.37.82-9.4,2.49-2.14,1.7-3.26,4.23-3.26,7.32,0,5.23,3.29,8.85,9.89,10.78"/>
-      <path class="cls-1" d="M416.83,204.15v-22.64H147.13c-8.62,0-15.6-6.99-15.6-15.6V52.89c0-3.07.9-5.5,2.76-7.4,1.87-1.93,4.57-3.38,7.9-4
.29l15.68-2.83c6.49-1.9,9.78-5.52,9.78-10.75,0-3.1-1.09-5.62-3.13-7.3-1.99-1.69-5.12-2.51-9.59-2.51H50.64c-4.42,0-7.58.81-9.67,2.49-2.13,1.6
9-3.21,4.16-3.21,7.32,0,5.24,3.37,8.86,10.11,10.78l15.21,2.78c3.55.93,6.33,2.38,8.25,4.3,1.84,1.94,2.77,4.43,2.77,7.41v128.62H0v22.64h269.7c
8.62,0,15.6,6.98,15.6,15.6v95.59c0,3.01-.9,5.51-2.67,7.42-1.75,1.9-4.47,3.34-7.99,4.27l-15.68,2.83c-6.49,1.9-9.78,5.52-9.78,10.75,0,2.94,1.0
9,5.36,3.23,7.19,2.04,1.73,5.21,2.62,9.43,2.62h104.35c4.4,0,7.57-.86,9.7-2.62,2.11-1.8,3.18-4.22,3.18-7.19,0-5.24-3.37-8.86-10.11-10.77l-15.
27-2.78c-3.56-.93-6.32-2.38-8.19-4.3-1.84-1.93-2.77-4.43-2.77-7.41v-111.19h74.1Z"/>
-    </g>
+<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 140" fill="none">
+  <g transform="translate(8, 18) scale(1.62)">
+    <path fill="#f4f4f6" d="M11 10H22V54H11C9.89543 54 9 53.1046 9 52V12C9 10.8954 9.89543 10 11 10Z"/>
+    <path fill="#f4f4f6" d="M42 10H53C54.1046 10 55 10.8954 55 12V52C55 53.1046 54.1046 54 53 54H42V10Z"/>
+    <path fill="#e11d2e" d="M22 22.5L42 30.2V33.8L22 41.5V22.5Z"/>
   </g>
+  <text x="142" y="92" fill="#f4f4f6" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="68" font-weight="800" letter-
spacing="6">HAVOC</text>
+  <text x="466" y="92" fill="#e11d2e" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="68" font-weight="600" letter-
spacing="12">CINE</text>
 </svg>
\ No newline at end of file
diff --git a/src/chrome/sidebar.tsx b/src/chrome/sidebar.tsx
index 8510470b3..4dea8b3ad 100644
--- a/src/chrome/sidebar.tsx
+++ b/src/chrome/sidebar.tsx
@@ -1,7 +1,7 @@
 import { useContextMenu } from "@/lib/context-menu";
 import { ChevronDown, ChevronUp, Lock } from "lucide-react";
 import { useEffect, useRef, useState, type ReactNode } from "react";
-import { HarborMark } from "@/components/icons/harbor-mark";
+import { HarborMark, HavocWordmark } from "@/components/icons/harbor-mark";
 import { ProfileChip } from "@/chrome/sidebar/profile-chip";
 import { useT } from "@/lib/i18n";
 import { useSettings } from "@/lib/settings";
@@ -55,8 +55,8 @@ export function Sidebar() {
         <div
           data-tauri-drag-region
           data-harbor-sidebar-brand
-          className={`flex shrink-0 items-center justify-center gap-0.5 px-3 text-ink ${
-            collapsed ? "" : "lg:justify-start lg:px-7"
+          className={`flex shrink-0 items-center justify-center gap-2.5 px-3 text-ink ${
+            collapsed ? "" : "lg:justify-start lg:px-6"
           } ${hybridBar ? "h-12" : "h-20"}`}
         >
           {!hybridBar && (
@@ -66,10 +66,12 @@ export function Sidebar() {
                   src={customMark}
                   alt=""
                   draggable={false}
-                  className={`h-9 w-9 shrink-0 object-contain ${collapsed ? "" : "lg:h-10 lg:w-10"}`}
+                  className={`h-8 w-8 shrink-0 object-contain ${collapsed ? "" : "lg:h-9 lg:w-9"}`}
                 />
               ) : (
-                <HarborMark className={`h-9 w-9 shrink-0 ${collapsed ? "" : "lg:h-10 lg:w-10"}`} />
+                <HarborMark
+                  className={`h-8 w-8 shrink-0 drop-shadow-[0_0_14px_rgba(225,29,46,0.22)] ${collapsed ? "" : "lg:h-9 lg:w-9"}`}
+                />
               )}
             </span>
           )}
@@ -88,45 +90,20 @@ export function Sidebar() {
               <span
                 data-harbor-sidebar-label
                 aria-hidden={collapsed || undefined}
-                className="hidden whitespace-nowrap text-[42px] font-bold leading-none tracking-tight lg:inline-flex lg:items-center"
+                className="hidden whitespace-nowrap text-[24px] font-bold leading-none tracking-tight lg:inline-flex lg:items-center lg:gap
-1.5"
                 style={{
                   fontFamily: '"Fredoka", "Baloo 2", system-ui, sans-serif',
-                  transform: "translateY(1px)",
                 }}
               >
-                Harb
-                <img
-                  src="/kids/wheel.png"
-                  alt="o"
-                  draggable={false}
-                  className="inline-block h-[0.92em] w-auto"
-                  style={{
-                    transform: "translateY(0.08em)",
-                    marginLeft: "-5px",
-                    marginRight: "-5px",
-                  }}
-                />
-                r
+                <span>HAVOC</span>
+                <span className="text-accent">KIDS</span>
               </span>
             ) : (
-              <span
+              <HavocWordmark
                 data-harbor-sidebar-label
                 aria-hidden={collapsed || undefined}
-                className="hidden whitespace-nowrap text-[44px] font-medium leading-none tracking-tight lg:inline"
-                style={{
-                  fontFamily: '"Fraunces", "Iowan Old Style", "Georgia", serif',
-                  transform: "translateY(2px)",
-                }}
-              >
-                Harb
-                <span
-                  className="inline-block"
-                  style={{ transform: "rotate(7deg)", transformOrigin: "50% 65%" }}
-                >
-                  o
-                </span>
-                r
-              </span>
+                className="hidden lg:inline-flex"
+              />
             ))}
         </div>
         <ScrollableNav
@@ -411,18 +388,18 @@ function NavItem({
         data-nav-drop-id={id}
         aria-label={gated ? t("chrome.lockedRequiresPin", { label: text }) : text}
         title={gated ? t("chrome.lockedShort", { label: text }) : text}
-        className={`group relative flex items-center justify-center gap-4 transition-colors duration-150 ${
-          big ? "h-[68px] rounded-2xl text-[20px] font-bold" : "h-14 rounded-lg text-[16px]"
-        } ${collapsed ? "" : big ? "lg:justify-start lg:px-5" : "lg:justify-start lg:px-4"} ${
+        className={`group relative flex items-center justify-center gap-3.5 transition-all duration-150 ${
+          big ? "h-[64px] rounded-xl text-[19px] font-bold" : "h-12 rounded-lg text-[14.5px] font-medium"
+        } ${collapsed ? "" : big ? "lg:justify-start lg:px-5" : "lg:justify-start lg:px-3.5"} ${
           drag.over ? "ring-2 ring-accent" : ""
         } ${
           collapsed
             ? active
-              ? "text-accent"
-              : "text-ink-muted hover:text-ink"
+              ? "bg-accent/12 text-accent ring-1 ring-accent/35"
+              : "text-ink-muted hover:bg-elevated/60 hover:text-ink"
             : active
-              ? "bg-elevated text-ink ring-1 ring-edge"
-              : "text-ink-muted hover:bg-elevated/50 hover:text-ink"
+              ? "bg-elevated text-ink ring-1 ring-accent/35 shadow-[inset_3px_0_0_var(--color-accent),0_6px_18px_-10px_rgba(225,29,46,0.35)
]"
+              : "text-ink-muted hover:bg-elevated/55 hover:text-ink"
         }`}
       >
         <span
diff --git a/src/chrome/siderail.tsx b/src/chrome/siderail.tsx
index 626664818..8a2b8bcdf 100644
--- a/src/chrome/siderail.tsx
+++ b/src/chrome/siderail.tsx
@@ -2,7 +2,7 @@ import { usePreviewNavCustomization } from "@/lib/theme-preview";
 import { useContextMenu } from "@/lib/context-menu";
 import { useState } from "react";
 import { Search } from "lucide-react";
-import { HarborMark } from "@/components/icons/harbor-mark";
+import { HarborMark, HavocWordmark } from "@/components/icons/harbor-mark";
 import { NotificationCenter } from "@/components/notification-center/notification-center";
 import { AccountMenu } from "@/chrome/account-menu/account-menu";
 import { CollapseToggle } from "@/chrome/sidebar/collapse-toggle";
@@ -108,14 +108,7 @@ export function SideRail() {
             aria-label={t("chrome.harborHome")}
           >
             <HarborMark className="h-[22px] w-[22px] shrink-0 drop-shadow-[0_0_10px_var(--color-accent-soft)]" />
-            {!collapsed && (
-              <span
-                className="text-[25px] font-medium leading-none tracking-tight"
-                style={{ fontFamily: "var(--font-display)" }}
-              >
-                Harbor
-              </span>
-            )}
+            {!collapsed && <HavocWordmark size="sm" />}
           </button>
         </div>
 
diff --git a/src/chrome/topbar.tsx b/src/chrome/topbar.tsx
index b6e4d67b0..9143fbf19 100644
--- a/src/chrome/topbar.tsx
+++ b/src/chrome/topbar.tsx
@@ -270,7 +270,7 @@ function CloseConfirmKids({
           className="pointer-events-none absolute -bottom-2 -right-2 h-20 w-auto opacity-85"
           style={{ transform: "scaleX(-1)" }}
         />
-        <h2 className="relative font-display text-[32px] font-bold">{t("Close Harbor?")}</h2>
+        <h2 className="relative font-display text-[32px] font-bold">{t("Close HAVOC CINE?")}</h2>
         <p className="relative mt-2 text-[16px] font-medium text-white/85">
           {t("Ask a grown-up before you close.")}
         </p>
@@ -480,7 +480,7 @@ function SearchPill() {
       className={
         settings.liquidGlass
           ? "flex h-full w-full items-center gap-3 rounded-full bg-transparent px-5 text-start outline-none"
-          : "harbor-search-pill flex h-11 w-full items-center gap-3 rounded-full border border-edge-soft/60 bg-elevated/80 px-5 text-start 
outline-none transition-colors duration-200 hover:bg-elevated"
+          : "harbor-search-pill flex h-11 w-full items-center gap-3 rounded-full border border-edge bg-surface/90 px-5 text-start outline-n
one transition-all duration-200 hover:border-accent/45 hover:bg-elevated focus-within:border-accent/60 focus-within:shadow-[0_0_0_3px_var(--
color-accent-soft)]"
       }
     >
       <Search size={16} strokeWidth={1.75} className="shrink-0 text-ink-subtle" />
diff --git a/src/components/auth-modal.tsx b/src/components/auth-modal.tsx
index a6b9a6fdc..e8ae0b038 100644
--- a/src/components/auth-modal.tsx
+++ b/src/components/auth-modal.tsx
@@ -44,7 +44,7 @@ export function AuthModal({ onClose }: { onClose: () => void }) {
       <form
         onMouseDown={(e) => e.stopPropagation()}
         onSubmit={submit}
-        className="animate-dialog-in flex w-[min(92vw,420px)] flex-col gap-5 rounded-md bg-surface p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0
,0.6)]"
+        className="animate-dialog-in flex w-[min(92vw,420px)] flex-col gap-5 rounded-xl border border-edge bg-surface p-7 shadow-[0_32px_90
px_-20px_rgba(0,0,0,0.85),0_0_40px_-24px_rgba(225,29,46,0.2)]"
       >
         <div className="flex flex-col gap-1.5">
           <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink-subtle">
@@ -88,11 +88,11 @@ export function AuthModal({ onClose }: { onClose: () => void }) {
           className="flex items-center gap-2.5 self-start text-start"
         >
           <span
-            className={`flex h-4 w-4 items-center justify-center rounded-[4px] transition-colors ${
-              remember ? "bg-ink" : "bg-edge"
+            className={`flex h-4 w-4 items-center justify-center rounded-[4px] border transition-colors ${
+              remember ? "border-accent bg-accent" : "border-edge bg-elevated"
             }`}
           >
-            {remember && <Check size={11} strokeWidth={3} className="text-canvas" />}
+            {remember && <Check size={11} strokeWidth={3} className="text-white" />}
           </span>
           <span className="flex flex-col">
             <span className="text-[13px] font-medium text-ink">{t("Remember me")}</span>
@@ -111,7 +111,7 @@ export function AuthModal({ onClose }: { onClose: () => void }) {
         <button
           type="submit"
           disabled={busy || !email || !password}
-          className="harbor-press-pop flex h-11 items-center justify-center gap-2 rounded-md bg-ink text-[13.5px] font-semibold text-canvas
 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
+          className="harbor-press-pop flex h-11 items-center justify-center gap-2 rounded-lg bg-accent text-[13.5px] font-semibold text-whi
te shadow-[0_8px_24px_-8px_rgba(225,29,46,0.5)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
         >
           {busy ? (
             <>
@@ -178,7 +178,7 @@ function Field({
           onChange={(e) => onChange(e.target.value)}
           spellCheck={false}
           autoComplete={isPassword ? "current-password" : "email"}
-          className={`h-11 w-full rounded-md bg-canvas px-3.5 text-[14px] text-ink outline-none transition-colors focus:bg-elevated disable
d:opacity-50 ${
+          className={`h-11 w-full rounded-lg border border-edge-soft bg-canvas px-3.5 text-[14px] text-ink outline-none transition-colors f
ocus:border-accent/60 focus:bg-elevated disabled:opacity-50 ${
             isPassword ? "pe-11" : ""
           }`}
         />
diff --git a/src/components/continue-card.tsx b/src/components/continue-card.tsx
index 2133ee8bd..c3ca67da9 100644
--- a/src/components/continue-card.tsx
+++ b/src/components/continue-card.tsx
@@ -1137,9 +1137,9 @@ export const ContinueCard = memo(function ContinueCard({
               </span>
             </div>
           )}
-          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-canvas/40">
+          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-canvas/75">
             <div
-              className={`h-full ${isWaiting ? "bg-amber-500" : "bg-accent"}`}
+              className={`h-full transition-[width] duration-300 ${isWaiting ? "bg-amber-500" : "bg-accent shadow-[0_0_8px_var(--color-acce
nt-glow)]"}`}
               style={{ width: `${isWaiting ? 100 : progress * 100}%` }}
             />
           </div>
@@ -1181,7 +1181,7 @@ export const ContinueCard = memo(function ContinueCard({
             disabled={pending || playbackBlocked}
             aria-label={t("Play {name}", { name: displayTitle })}
             title={t("Play")}
-            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-canvas ring-1 ring-white/15 shadow-[0
_10px_28px_-8px_rgba(0,0,0,0.6)] transition-transform duration-150 hover:scale-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-
visible:ring-accent"
+            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border border-edge bg-surface/90 text-in
k shadow-[0_12px_32px_-8px_rgba(0,0,0,0.8)] transition-all duration-150 hover:scale-[1.06] hover:border-accent hover:bg-accent hover:text-wh
ite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
           >
             <Play size={22} fill="currentColor" className="ml-0.5 text-ink" />
           </button>
diff --git a/src/components/harbor-loader.tsx b/src/components/harbor-loader.tsx
index e471a0811..a6a101878 100644
--- a/src/components/harbor-loader.tsx
+++ b/src/components/harbor-loader.tsx
@@ -2,8 +2,8 @@ import lottie, { type AnimationItem } from "lottie-web";
 import { useCallback, useEffect, useRef, useState } from "react";
 import whiteBoat from "@/assets/lottie/addons-boat-white.json";
 import darkBoat from "@/assets/lottie/addons-boat-dark.json";
-import harborBoat from "@/assets/lottie/harbor-loader.json";
 import { CustomArtwork } from "./custom-artwork";
+import { HarborMark } from "./icons/harbor-mark";
 import {
   prefetchTopAddonLogos,
   prefetchedTopAddonLogos,
@@ -76,7 +76,7 @@ export function HarborLoader({
         />
       )}
       {caption && (
-        <p className="harbor-loader-cap mt-1 text-[12.5px] font-medium uppercase tracking-[0.18em] text-white/70">
+        <p className="harbor-loader-cap mt-1 text-[12px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
           {caption}
         </p>
       )}
@@ -84,6 +84,51 @@ export function HarborLoader({
   );
 }
 
+function HavocCineSpinner({ size }: { size: Size }) {
+  const markSize =
+    size === "xs"
+      ? "h-3.5 w-3.5"
+      : size === "sm"
+        ? "h-7 w-7"
+        : size === "md"
+          ? "h-11 w-11"
+          : size === "lg"
+            ? "h-14 w-14"
+            : "h-16 w-16";
+  return (
+    <div
+      className={`harbor-loader-art relative flex items-center justify-center ${SIZE_CLASS[size]}`}
+      aria-hidden
+    >
+      <svg className="h-full w-full -rotate-90" viewBox="0 0 64 64" fill="none">
+        <circle
+          cx="32"
+          cy="32"
+          r="27"
+          stroke="currentColor"
+          strokeOpacity="0.1"
+          strokeWidth="2.5"
+          className="text-ink"
+        />
+        <circle
+          cx="32"
+          cy="32"
+          r="27"
+          stroke="var(--color-accent, #e11d2e)"
+          strokeWidth="2.5"
+          strokeLinecap="round"
+          strokeDasharray="52 120"
+          className="origin-center animate-spin"
+          style={{ animationDuration: "1.1s" }}
+        />
+      </svg>
+      <HarborMark
+        className={`absolute ${markSize} text-ink drop-shadow-[0_0_12px_rgba(225,29,46,0.35)]`}
+      />
+    </div>
+  );
+}
+
 function Boat({ size, keyed, logos }: { size: Size; keyed: boolean; logos?: string[] }) {
   const ref = useRef<HTMLDivElement | null>(null);
   const cargo = keyed || logos !== undefined;
@@ -116,13 +161,13 @@ function Boat({ size, keyed, logos }: { size: Size; keyed: boolean; logos?: stri
   }, []);
 
   useEffect(() => {
-    if (!ref.current) return;
+    if (!cargo || !ref.current) return;
     const anim: AnimationItem = lottie.loadAnimation({
       container: ref.current,
       renderer: "svg",
       loop: true,
       autoplay: true,
-      animationData: cargo ? (dark ? whiteBoat : darkBoat) : harborBoat,
+      animationData: dark ? whiteBoat : darkBoat,
     });
     const onLoaded = () => {
       cycleRef.current = 0;
@@ -142,8 +187,10 @@ function Boat({ size, keyed, logos }: { size: Size; keyed: boolean; logos?: stri
   }, [dark, paint, cargo]);
 
   useEffect(() => {
-    paint();
-  }, [effective, paint]);
+    if (cargo) paint();
+  }, [cargo, effective, paint]);
+
+  if (!cargo) return <HavocCineSpinner size={size} />;
 
   return <div ref={ref} className={`harbor-loader-art ${SIZE_CLASS[size]}`} aria-hidden />;
 }
diff --git a/src/components/hero.tsx b/src/components/hero.tsx
index a3f226920..cee368f44 100644
--- a/src/components/hero.tsx
+++ b/src/components/hero.tsx
@@ -347,7 +347,7 @@ export const Hero = memo(function Hero({
         <div className="max-w-2xl">
           {rank && (
             <div className="group/rank relative mb-5 inline-flex self-start">
-              <div className="inline-flex cursor-help items-center gap-1.5 rounded-md bg-canvas/85 px-2.5 py-1 text-[12px] font-semibold te
xt-ink">
+              <div className="inline-flex cursor-help items-center gap-1.5 rounded-md border border-accent/35 bg-canvas/90 px-2.5 py-1 text
-[12px] font-semibold text-ink shadow-[0_6px_18px_-8px_rgba(225,29,46,0.35)]">
                 <TrendingUp size={12} className="text-accent" />
                 <span>
                   {t("#{position} in {label} Today", {
@@ -430,7 +430,7 @@ export const Hero = memo(function Hero({
                 e.stopPropagation();
                 openMeta({ ...meta, logo: logo ?? meta.logo });
               }}
-              className={`flex h-12 items-center gap-2.5 ${actionRadius} bg-ink px-7 text-[15px] font-semibold text-canvas transition-trans
form duration-200 hover:scale-[1.03] active:scale-[0.98]`}
+              className={`flex h-12 items-center gap-2.5 ${actionRadius} bg-accent px-7 text-[15px] font-semibold text-white shadow-[0_12px
_30px_-8px_rgba(225,29,46,0.55)] transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]`}
             >
               <Play size={18} fill="currentColor" />
               {t("Play")}
@@ -441,7 +441,7 @@ export const Hero = memo(function Hero({
                   e.stopPropagation();
                   openMeta({ ...meta, logo: logo ?? meta.logo });
                 }}
-                className={`flex h-12 items-center gap-2.5 ${actionRadius} bg-canvas/80 px-6 text-[15px] font-medium text-ink transition-co
lors duration-200 hover:bg-canvas/95`}
+                className={`flex h-12 items-center gap-2.5 ${actionRadius} border border-edge bg-surface/85 px-6 text-[15px] font-medium te
xt-ink backdrop-blur-md transition-all duration-200 hover:border-accent/45 hover:bg-elevated/95`}
               >
                 <Info size={18} strokeWidth={2} />
                 {t("More info")}
@@ -461,7 +461,7 @@ export const Hero = memo(function Hero({
                     videos: meta.videos,
                   });
                 }}
-                className={`flex h-12 items-center gap-2.5 ${actionRadius} bg-canvas/80 px-6 text-[15px] font-medium text-ink transition-co
lors duration-200 hover:bg-canvas/95`}
+                className={`flex h-12 items-center gap-2.5 ${actionRadius} border border-edge bg-surface/85 px-6 text-[15px] font-medium te
xt-ink backdrop-blur-md transition-all duration-200 hover:border-accent/45 hover:bg-elevated/95`}
               >
                 {inWatchlist ? (
                   <Check size={18} strokeWidth={2.4} />
diff --git a/src/components/icons/harbor-mark.tsx b/src/components/icons/harbor-mark.tsx
index d596981ad..eec1f1da1 100644
--- a/src/components/icons/harbor-mark.tsx
+++ b/src/components/icons/harbor-mark.tsx
@@ -1,17 +1,52 @@
 export function HarborMark({ className }: { className?: string }) {
   return (
-    <svg viewBox="0 0 700 642.88" fill="currentColor" aria-hidden className={className}>
-      <g transform="matrix(0.13333333,0,0,-0.13333333,0,642.88)">
-        <path d="m 72.0781,1534.27 c 0,0 1127.5819,922.03 1526.9319,2636.89 0,0 463.95,-1274.4 17.61,-2625.15 L 72.0781,1534.27" />
-        <path
-          className="harbor-mark-sail"
-          d="M 3975.59,2945.05 2812.18,2222.26 c -36.68,-22.79 -84.13,3.59 -84.13,46.78 v 1391.45 c 0,42.35 45.8,68.85 82.51,47.75 l 1163.4
1,-668.68 c 36.11,-20.75 37,-72.53 1.62,-94.51 z M 2021.85,4821.57 V 1438.84 l 2818.94,416.96 c 0,0 252.54,2501.82 -2818.94,2965.77"
-        />
-        <path
-          className="harbor-mark-hull"
-          d="m 615.313,4.40234 c 0,0 -364.817,308.39866 -604.4224,706.25766 -28.3125,47.012 1.4922,107.77 55.8555,115.281 L 5090.13,1520.12
 c 57.31,7.92 102.66,-47.69 82.95,-102.09 C 5065.81,1122 4746.77,351.742 4222.68,0 L 615.313,4.40234"
-        />
-      </g>
+    <svg viewBox="0 0 64 64" fill="none" aria-hidden className={className}>
+      {/* Left architectural pillar */}
+      <path
+        className="harbor-mark-hull"
+        fill="currentColor"
+        d="M11 10H22V54H11C9.89543 54 9 53.1046 9 52V12C9 10.8954 9.89543 10 11 10Z"
+      />
+      {/* Right architectural pillar */}
+      <path
+        className="harbor-mark-hull"
+        fill="currentColor"
+        d="M42 10H53C54.1046 10 55 10.8954 55 12V52C55 53.1046 54.1046 54 53 54H42V10Z"
+      />
+      {/* Kinetic crimson cinema play-beam */}
+      <path
+        className="harbor-mark-sail"
+        fill="var(--color-accent, #e11d2e)"
+        d="M22 22.5L42 30.2V33.8L22 41.5V22.5Z"
+      />
     </svg>
   );
 }
+
+export const HavocMark = HarborMark;
+
+export function HavocWordmark({
+  className = "",
+  size = "md",
+}: {
+  className?: string;
+  size?: "sm" | "md" | "lg" | "xl";
+}) {
+  const sizeCls =
+    size === "sm"
+      ? "text-[16px]"
+      : size === "lg"
+        ? "text-[26px]"
+        : size === "xl"
+          ? "text-[54px] sm:text-[64px]"
+          : "text-[21px]";
+  return (
+    <span
+      className={`inline-flex items-baseline gap-1.5 whitespace-nowrap leading-none select-none ${sizeCls} ${className}`}
+      style={{ fontFamily: "var(--font-display)" }}
+    >
+      <span className="font-extrabold tracking-[0.06em] text-ink">HAVOC</span>
+      <span className="font-semibold tracking-[0.18em] text-accent">CINE</span>
+    </span>
+  );
+}
diff --git a/src/index.css b/src/index.css
index 5cf0d9ec9..4b0b7e438 100644
--- a/src/index.css
+++ b/src/index.css
@@ -35,32 +35,34 @@
 }
 
 @theme {
-  --color-canvas: oklch(0.18 0.004 260);
-  --color-surface: oklch(0.22 0.004 260);
-  --color-elevated: oklch(0.27 0.004 260);
-  --color-raised: oklch(0.32 0.004 260);
-  --color-ink: oklch(0.97 0.003 260);
-  --color-ink-muted: oklch(0.72 0.003 260);
-  --color-ink-subtle: oklch(0.65 0.003 260);
-  --color-edge: oklch(0.36 0.004 260 / 0.55);
-  --color-edge-soft: oklch(0.36 0.004 260 / 0.25);
-  --color-accent: oklch(0.78 0.13 60);
-  --color-accent-soft: oklch(0.78 0.13 60 / 0.18);
-  --color-danger: oklch(0.55 0.18 25);
-  --color-success: oklch(0.68 0.15 150);
+  --color-canvas: #070709;
+  --color-surface: #0f1014;
+  --color-elevated: #16171d;
+  --color-raised: #20222b;
+  --color-ink: #f4f4f6;
+  --color-ink-muted: #a3a6b3;
+  --color-ink-subtle: #686c7a;
+  --color-edge: rgba(255, 255, 255, 0.11);
+  --color-edge-soft: rgba(255, 255, 255, 0.055);
+  --color-accent: #e11d2e;
+  --color-accent-deep: #8b0f1b;
+  --color-accent-soft: rgba(225, 29, 46, 0.16);
+  --color-accent-glow: rgba(225, 29, 46, 0.28);
+  --color-danger: #ef4444;
+  --color-success: #22c55e;
 
   --radius-sm: 6px;
   --radius-md: 10px;
   --radius-lg: 14px;
-  --radius-xl: 20px;
-  --radius-2xl: 28px;
+  --radius-xl: 18px;
+  --radius-2xl: 24px;
 
-  --font-display: "Sentient", "Iowan Old Style", "Georgia", serif;
-  --font-sans: "Switzer", "Inter", system-ui, sans-serif;
+  --font-display: "Cabinet Grotesk", "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
+  --font-sans: "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
   --font-mono: "JetBrains Mono", ui-monospace, monospace;
-  --font-channel: "General Sans", "Switzer", "Inter", system-ui, sans-serif;
-  --font-anime: "WonderfulFontyCure", "Sentient", "Georgia", serif;
-  --font-book: "Blending", "Sentient", "Georgia", serif;
+  --font-channel: "General Sans", "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
+  --font-anime: "WonderfulFontyCure", "Cabinet Grotesk", sans-serif;
+  --font-book: "Blending", "Cabinet Grotesk", sans-serif;
   --font-rank: "Oswald", "Arial Narrow", "Helvetica Neue", sans-serif;
   --font-arabic: "Geeza Pro", "SF Arabic", "Segoe UI", "Tahoma", "Noto Naskh Arabic", serif;
 
@@ -599,8 +601,8 @@ main[data-kids="on"]::-webkit-scrollbar-thumb:hover {
 }
 
 ::-webkit-scrollbar {
-  width: 8px;
-  height: 8px;
+  width: 7px;
+  height: 7px;
 }
 
 ::-webkit-scrollbar-track {
@@ -608,32 +610,35 @@ main[data-kids="on"]::-webkit-scrollbar-thumb:hover {
 }
 
 ::-webkit-scrollbar-thumb {
-  background: var(--color-edge);
-  border-radius: 8px;
+  background: color-mix(in srgb, var(--color-raised) 85%, transparent);
+  border-radius: 999px;
+  border: 1px solid transparent;
+  background-clip: padding-box;
 }
 
 ::-webkit-scrollbar-thumb:hover {
-  background: var(--color-raised);
+  background: color-mix(in srgb, var(--color-accent) 60%, var(--color-raised));
+  background-clip: padding-box;
 }
 
 .harbor-scroll {
   scrollbar-width: thin;
-  scrollbar-color: var(--color-edge-soft) transparent;
+  scrollbar-color: var(--color-edge) transparent;
 }
 .harbor-scroll:hover {
-  scrollbar-color: var(--color-edge) transparent;
+  scrollbar-color: color-mix(in srgb, var(--color-accent) 55%, var(--color-raised)) transparent;
 }
 .harbor-scroll::-webkit-scrollbar {
-  width: 8px;
-  height: 8px;
+  width: 7px;
+  height: 7px;
 }
 .harbor-scroll::-webkit-scrollbar-track {
   background: transparent;
 }
 .harbor-scroll::-webkit-scrollbar-thumb {
-  background: var(--color-edge-soft);
+  background: var(--color-edge);
   border-radius: 999px;
-  border: 2px solid transparent;
+  border: 1.5px solid transparent;
   background-clip: padding-box;
 }
 .guide-scroll {
@@ -660,7 +665,7 @@ main[data-kids="on"]::-webkit-scrollbar-thumb:hover {
 }
 
 .harbor-scroll::-webkit-scrollbar-thumb:hover {
-  background: var(--color-edge);
+  background: color-mix(in srgb, var(--color-accent) 60%, var(--color-raised));
   background-clip: padding-box;
 }
 
@@ -3135,15 +3140,27 @@ html[data-theme-layout="stremio"] .harbor-cinema-badge {
   border-color: color-mix(in srgb, var(--color-ink) 28%, transparent);
 }
 
-button.group:not([data-no-card-ring]):hover .harbor-card-ring::after {
+button.group:not([data-no-card-ring]):hover .harbor-card-ring::after,
+button.group:not([data-no-card-ring]):focus-visible .harbor-card-ring::after {
   content: "";
   position: absolute;
   inset: 0;
   border-radius: inherit;
-  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--color-accent) 60%, transparent);
+  box-shadow:
+    inset 0 0 0 1.5px color-mix(in srgb, var(--color-accent) 75%, transparent),
+    0 14px 32px -12px color-mix(in srgb, var(--color-accent) 32%, transparent);
   pointer-events: none;
 }
 
+.harbor-poster {
+  border: 1px solid var(--color-edge-soft);
+  transition: border-color 200ms var(--ease-out), box-shadow 220ms var(--ease-out);
+}
+button.group:hover .harbor-poster,
+button.group:focus-visible .harbor-poster {
+  border-color: color-mix(in srgb, var(--color-accent) 45%, var(--color-edge));
+}
+
 html[data-theme-card="stremio"] button.group:not([data-no-card-ring]):hover > .relative {
   transform: none;
 }
@@ -3560,6 +3577,7 @@ html[data-theme-layout="minui"] .harbor-together-pill {
 .harbor-skel {
   position: relative;
   overflow: hidden;
+  border: 1px solid var(--color-edge-soft);
 }
 .harbor-skel::after {
   content: "";
@@ -3567,9 +3585,9 @@ html[data-theme-layout="minui"] .harbor-together-pill {
   inset: 0;
   background: linear-gradient(
     100deg,
-    transparent 25%,
-    rgba(255, 255, 255, 0.07) 50%,
-    transparent 75%
+    transparent 20%,
+    color-mix(in srgb, var(--color-accent) 8%, rgba(255, 255, 255, 0.06)) 50%,
+    transparent 80%
   );
   transform: translateX(-100%);
   animation: harbor-skel-sweep 1.5s ease-in-out infinite;
@@ -4581,7 +4599,7 @@ html[data-theme-card="crunch"][dir="rtl"] .harbor-profile-dropdown {
   background: linear-gradient(
     90deg,
     transparent,
-    color-mix(in srgb, var(--color-ink) 7%, transparent),
+    color-mix(in srgb, var(--color-accent) 9%, color-mix(in srgb, var(--color-ink) 6%, transparent)),
     transparent
   );
   transform: translateX(-100%);
@@ -5584,20 +5602,21 @@ html[data-scrolling] .harbor-shimmer::after {
 }
 
 .hset-btn-primary {
-  background: var(--color-ink);
-  border-color: transparent;
-  color: var(--color-canvas);
+  background: var(--color-accent);
+  border-color: color-mix(in srgb, var(--color-accent) 80%, #ffffff);
+  color: #ffffff;
+  box-shadow: 0 8px 22px -10px color-mix(in srgb, var(--color-accent) 60%, transparent);
 }
 
 .hset-btn-primary:hover:not(:disabled) {
-  background: var(--color-ink);
-  border-color: transparent;
-  color: var(--color-canvas);
-  opacity: 0.9;
+  background: var(--color-accent);
+  border-color: color-mix(in srgb, var(--color-accent) 80%, #ffffff);
+  color: #ffffff;
+  filter: brightness(1.08);
 }
 
 .hset-btn-primary:active:not(:disabled) {
-  background: var(--color-ink);
+  background: var(--color-accent);
 }
 
 .hset-btn-primary:disabled {
@@ -6839,7 +6858,12 @@ html:not([data-input-modality="pointer"]) [data-settings-search-field]:has(input
 
 .hset-rail-row.is-on {
   color: var(--color-ink);
-  background: color-mix(in srgb, var(--color-ink) 8%, transparent);
+  background: color-mix(in srgb, var(--color-accent) 14%, var(--color-elevated));
+  box-shadow: inset 3px 0 0 var(--color-accent);
+}
+
+.hset-rail-row.is-on .hset-rail-chip {
+  color: var(--color-accent);
 }
 
 .hset-rail-chip {
@@ -6853,7 +6877,7 @@ html:not([data-input-modality="pointer"]) [data-settings-search-field]:has(input
 }
 
 .hset-rail-row.is-on .hset-rail-chip {
-  color: inherit;
+  color: var(--color-accent);
 }
 
 .hset-rail-label {
@@ -7720,14 +7744,14 @@ button.hset-rail-me:hover,
   background:
     linear-gradient(
       180deg,
-      color-mix(in srgb, var(--color-ink) 3%, transparent),
-      transparent 100px
+      color-mix(in srgb, var(--color-accent) 4%, transparent),
+      transparent 110px
     ),
-    var(--color-elevated);
+    var(--color-surface);
   box-shadow:
-    inset 0 1px 0 color-mix(in srgb, var(--color-ink) 4%, transparent),
-    0 12px 36px -14px rgb(0 0 0 / 45%),
-    0 2px 8px -3px rgb(0 0 0 / 25%);
+    inset 0 1px 0 color-mix(in srgb, var(--color-ink) 5%, transparent),
+    0 18px 46px -14px rgb(0 0 0 / 72%),
+    0 2px 10px -3px rgb(0 0 0 / 40%);
 }
 .context-menu-scroll {
   overflow-y: auto;
