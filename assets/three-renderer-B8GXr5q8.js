import{c as Ga,N as It,S as $r,V as ht,C as Qe,F as Zr,a as Ge,R as Qr,w as ei,M as Xt,W as Ui,b as en,d as rt,L as Qt,H as yn,U as Yt,D as Ct,B as At,e as pn,f as Dn,p as Ha,E as Va,g as mt,P as Tn,A as za,h as Gn,i as wt,j as bn,k as gi,l as hn,m as mn,n as Jr,o as ka,q as Ht,r as Cn,s as Wa,t as Xa,u as an,O as Ya,v as Ka,x as qa,y as $a,z as Za,G as Qa,I as Ja,J as ja,K as eo,Q as to,T as no,X as io,Y as ro,Z as ao,_ as oo,$ as jr,a0 as ea,a1 as ta,a2 as xn,a3 as zt,a4 as ln,a5 as na,a6 as jt,a7 as so,a8 as co,a9 as lo,aa as fo,ab as ia,ac as uo,ad as po,ae as ho,af as mo,ag as ze,ah as _o,ai as go,aj as vo,ak as Kt,al as vi,am as vt,an as Dt,ao as ra,ap as Wt,aq as Lt,ar as wn,as as aa,at as oa,au as sa,av as ca,aw as Eo,ax as So,ay as Mo,az as To,aA as la,aB as kt,aC as xo,aD as Ao,aE as Ro,aF as fa,aG as bo,aH as ua,aI as da,aJ as Hn,aK as Vn,aL as zn,aM as kn,aN as Ze,aO as Li,aP as yi,aQ as Di,aR as Ii,aS as Ni,aT as Fi,aU as Oi,aV as Bi,aW as Gi,aX as Hi,aY as Vi,aZ as zi,a_ as ki,a$ as Wi,b0 as Xi,b1 as Yi,b2 as Ki,b3 as qi,b4 as $i,b5 as Zi,b6 as Qi,b7 as Ji,b8 as ji,b9 as er,ba as tr,bb as nr,bc as ir,bd as rr,be as ti,bf as ni,bg as ii,bh as ri,bi as ai,bj as oi,bk as si,bl as Co,bm as ar,bn as wo,bo as An,bp as Po,bq as or,br as sr,bs as cr,bt as ci,bu as li,bv as Uo,bw as pa,bx as Lo,by as In,bz as yo,bA as Do,bB as ha,bC as Ei,bD as lr,bE as ma,bF as fr,bG as _a,bH as _n,bI as tn,bJ as Io,bK as No,bL as Fo,bM as Oo,bN as Bo,bO as ur,bP as pt,bQ as Go,bR as Ho,bS as Vo,bT as zo,bU as ko,bV as Wo,bW as Xo,bX as Yo,bY as Ko,bZ as qo,b_ as $o,b$ as Zo,c0 as Qo,c1 as Jo,c2 as jo,c3 as es,c4 as ts,c5 as ns,c6 as is,c7 as Wn,c8 as rs,c9 as fi,ca as as,cb as Pn,cc as os,cd as dr,ce as ss}from"./three-core-D-cJAA2Z.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ga(){let e=null,t=!1,n=null,i=null;function a(r,o){n(r,o),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function cs(e){const t=new WeakMap;function n(s,p){const h=s.array,m=s.usage,d=h.byteLength,S=e.createBuffer();e.bindBuffer(p,S),e.bufferData(p,h,m),s.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=e.HALF_FLOAT;else if(h instanceof Uint16Array)s.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:S,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,p,h){const m=p.array,d=p.updateRanges;if(e.bindBuffer(h,s),d.length===0)e.bufferSubData(h,0,m);else{d.sort((g,A)=>g.start-A.start);let S=0;for(let g=1;g<d.length;g++){const A=d[S],T=d[g];T.start<=A.start+A.count+1?A.count=Math.max(A.count,T.start+T.count-A.start):(++S,d[S]=T)}d.length=S+1;for(let g=0,A=d.length;g<A;g++){const T=d[g];e.bufferSubData(h,T.start*m.BYTES_PER_ELEMENT,m,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const p=t.get(s);p&&(e.deleteBuffer(p.buffer),t.delete(s))}function o(s,p){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const m=t.get(s);(!m||m.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const h=t.get(s);if(h===void 0)t.set(s,n(s,p));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,s,p),h.version=s.version}}return{get:a,remove:r,update:o}}var ls=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fs=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,us=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ds=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ps=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ms=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_s=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gs=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Es=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ss=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ms=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ts=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xs=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,As=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ws=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ps=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Us=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ls=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ys=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ds=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Is=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ns=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Os=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gs="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vs=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,zs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ks=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ws=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xs=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ys=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ks=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$s=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zs=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Js=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,js=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ec=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,tc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,nc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ic=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ac=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sc=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_c=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vc=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ec=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ac=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cc=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lc=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ic=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Bc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Xc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$c=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,el=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tl=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,il=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,al=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ol=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ll=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ul=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ml=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_l=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gl=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,El=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sl=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ml=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xl=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Al=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rl=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bl=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cl=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wl=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pl=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ul=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ll=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yl=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dl=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Il=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nl=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fl=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ol=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bl=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gl=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hl=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vl=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:ls,alphahash_pars_fragment:fs,alphamap_fragment:us,alphamap_pars_fragment:ds,alphatest_fragment:ps,alphatest_pars_fragment:hs,aomap_fragment:ms,aomap_pars_fragment:_s,batching_pars_vertex:gs,batching_vertex:vs,begin_vertex:Es,beginnormal_vertex:Ss,bsdfs:Ms,iridescence_fragment:Ts,bumpmap_pars_fragment:xs,clipping_planes_fragment:As,clipping_planes_pars_fragment:Rs,clipping_planes_pars_vertex:bs,clipping_planes_vertex:Cs,color_fragment:ws,color_pars_fragment:Ps,color_pars_vertex:Us,color_vertex:Ls,common:ys,cube_uv_reflection_fragment:Ds,defaultnormal_vertex:Is,displacementmap_pars_vertex:Ns,displacementmap_vertex:Fs,emissivemap_fragment:Os,emissivemap_pars_fragment:Bs,colorspace_fragment:Gs,colorspace_pars_fragment:Hs,envmap_fragment:Vs,envmap_common_pars_fragment:zs,envmap_pars_fragment:ks,envmap_pars_vertex:Ws,envmap_physical_pars_fragment:tc,envmap_vertex:Xs,fog_vertex:Ys,fog_pars_vertex:Ks,fog_fragment:qs,fog_pars_fragment:$s,gradientmap_pars_fragment:Zs,lightmap_pars_fragment:Qs,lights_lambert_fragment:Js,lights_lambert_pars_fragment:js,lights_pars_begin:ec,lights_toon_fragment:nc,lights_toon_pars_fragment:ic,lights_phong_fragment:rc,lights_phong_pars_fragment:ac,lights_physical_fragment:oc,lights_physical_pars_fragment:sc,lights_fragment_begin:cc,lights_fragment_maps:lc,lights_fragment_end:fc,logdepthbuf_fragment:uc,logdepthbuf_pars_fragment:dc,logdepthbuf_pars_vertex:pc,logdepthbuf_vertex:hc,map_fragment:mc,map_pars_fragment:_c,map_particle_fragment:gc,map_particle_pars_fragment:vc,metalnessmap_fragment:Ec,metalnessmap_pars_fragment:Sc,morphinstance_vertex:Mc,morphcolor_vertex:Tc,morphnormal_vertex:xc,morphtarget_pars_vertex:Ac,morphtarget_vertex:Rc,normal_fragment_begin:bc,normal_fragment_maps:Cc,normal_pars_fragment:wc,normal_pars_vertex:Pc,normal_vertex:Uc,normalmap_pars_fragment:Lc,clearcoat_normal_fragment_begin:yc,clearcoat_normal_fragment_maps:Dc,clearcoat_pars_fragment:Ic,iridescence_pars_fragment:Nc,opaque_fragment:Fc,packing:Oc,premultiplied_alpha_fragment:Bc,project_vertex:Gc,dithering_fragment:Hc,dithering_pars_fragment:Vc,roughnessmap_fragment:zc,roughnessmap_pars_fragment:kc,shadowmap_pars_fragment:Wc,shadowmap_pars_vertex:Xc,shadowmap_vertex:Yc,shadowmask_pars_fragment:Kc,skinbase_vertex:qc,skinning_pars_vertex:$c,skinning_vertex:Zc,skinnormal_vertex:Qc,specularmap_fragment:Jc,specularmap_pars_fragment:jc,tonemapping_fragment:el,tonemapping_pars_fragment:tl,transmission_fragment:nl,transmission_pars_fragment:il,uv_pars_fragment:rl,uv_pars_vertex:al,uv_vertex:ol,worldpos_vertex:sl,background_vert:cl,background_frag:ll,backgroundCube_vert:fl,backgroundCube_frag:ul,cube_vert:dl,cube_frag:pl,depth_vert:hl,depth_frag:ml,distanceRGBA_vert:_l,distanceRGBA_frag:gl,equirect_vert:vl,equirect_frag:El,linedashed_vert:Sl,linedashed_frag:Ml,meshbasic_vert:Tl,meshbasic_frag:xl,meshlambert_vert:Al,meshlambert_frag:Rl,meshmatcap_vert:bl,meshmatcap_frag:Cl,meshnormal_vert:wl,meshnormal_frag:Pl,meshphong_vert:Ul,meshphong_frag:Ll,meshphysical_vert:yl,meshphysical_frag:Dl,meshtoon_vert:Il,meshtoon_frag:Nl,points_vert:Fl,points_frag:Ol,shadow_vert:Bl,shadow_frag:Gl,sprite_vert:Hl,sprite_frag:Vl},ie={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},bt={basic:{uniforms:pt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:pt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:pt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:pt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:pt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:pt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:pt([ie.points,ie.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:pt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:pt([ie.common,ie.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:pt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:pt([ie.sprite,ie.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:pt([ie.common,ie.displacementmap,{referencePosition:{value:new Ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:pt([ie.lights,ie.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};bt.physical={uniforms:pt([bt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const En={r:0,b:0,g:0},Ot=new ma,zl=new Xt;function kl(e,t,n,i,a,r,o){const s=new Qe(0);let p=r===!0?0:1,h,m,d=null,S=0,g=null;function A(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?n:t).get(M)),M}function T(w){let M=!1;const L=A(w);L===null?c(s,p):L&&L.isColor&&(c(L,1),M=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function f(w,M){const L=A(M);L&&(L.isCubeTexture||L.mapping===In)?(m===void 0&&(m=new Dt(new Ei(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:lr(bt.backgroundCube.uniforms),vertexShader:bt.backgroundCube.vertexShader,fragmentShader:bt.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(b,y,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),Ot.copy(M.backgroundRotation),Ot.x*=-1,Ot.y*=-1,Ot.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ot.y*=-1,Ot.z*=-1),m.material.uniforms.envMap.value=L,m.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(zl.makeRotationFromEuler(Ot)),m.material.toneMapped=rt.getTransfer(L.colorSpace)!==Ze,(d!==L||S!==L.version||g!==e.toneMapping)&&(m.material.needsUpdate=!0,d=L,S=L.version,g=e.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null)):L&&L.isTexture&&(h===void 0&&(h=new Dt(new ca(2,2),new Kt({name:"BackgroundMaterial",uniforms:lr(bt.background.uniforms),vertexShader:bt.background.vertexShader,fragmentShader:bt.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=L,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=rt.getTransfer(L.colorSpace)!==Ze,L.matrixAutoUpdate===!0&&L.updateMatrix(),h.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||S!==L.version||g!==e.toneMapping)&&(h.material.needsUpdate=!0,d=L,S=L.version,g=e.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function c(w,M){w.getRGB(En,ha(e)),i.buffers.color.setClear(En.r,En.g,En.b,M,o)}function C(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return s},setClearColor:function(w,M=1){s.set(w),p=M,c(s,p)},getClearAlpha:function(){return p},setClearAlpha:function(w){p=w,c(s,p)},render:T,addToRenderList:f,dispose:C}}function Wl(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=S(null);let r=a,o=!1;function s(v,P,O,Y,k){let V=!1;const z=d(Y,O,P);r!==z&&(r=z,h(r.object)),V=g(v,Y,O,k),V&&A(v,Y,O,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(v,P,O,Y),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function p(){return e.createVertexArray()}function h(v){return e.bindVertexArray(v)}function m(v){return e.deleteVertexArray(v)}function d(v,P,O){const Y=O.wireframe===!0;let k=i[v.id];k===void 0&&(k={},i[v.id]=k);let V=k[P.id];V===void 0&&(V={},k[P.id]=V);let z=V[Y];return z===void 0&&(z=S(p()),V[Y]=z),z}function S(v){const P=[],O=[],Y=[];for(let k=0;k<n;k++)P[k]=0,O[k]=0,Y[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:Y,object:v,attributes:{},index:null}}function g(v,P,O,Y){const k=r.attributes,V=P.attributes;let z=0;const q=O.getAttributes();for(const G in q)if(q[G].location>=0){const Se=k[G];let Te=V[G];if(Te===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Te=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Te=v.instanceColor)),Se===void 0||Se.attribute!==Te||Te&&Se.data!==Te.data)return!0;z++}return r.attributesNum!==z||r.index!==Y}function A(v,P,O,Y){const k={},V=P.attributes;let z=0;const q=O.getAttributes();for(const G in q)if(q[G].location>=0){let Se=V[G];Se===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor));const Te={};Te.attribute=Se,Se&&Se.data&&(Te.data=Se.data),k[G]=Te,z++}r.attributes=k,r.attributesNum=z,r.index=Y}function T(){const v=r.newAttributes;for(let P=0,O=v.length;P<O;P++)v[P]=0}function f(v){c(v,0)}function c(v,P){const O=r.newAttributes,Y=r.enabledAttributes,k=r.attributeDivisors;O[v]=1,Y[v]===0&&(e.enableVertexAttribArray(v),Y[v]=1),k[v]!==P&&(e.vertexAttribDivisor(v,P),k[v]=P)}function C(){const v=r.newAttributes,P=r.enabledAttributes;for(let O=0,Y=P.length;O<Y;O++)P[O]!==v[O]&&(e.disableVertexAttribArray(O),P[O]=0)}function w(v,P,O,Y,k,V,z){z===!0?e.vertexAttribIPointer(v,P,O,k,V):e.vertexAttribPointer(v,P,O,Y,k,V)}function M(v,P,O,Y){T();const k=Y.attributes,V=O.getAttributes(),z=P.defaultAttributeValues;for(const q in V){const G=V[q];if(G.location>=0){let se=k[q];if(se===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),se!==void 0){const Se=se.normalized,Te=se.itemSize,Oe=t.get(se);if(Oe===void 0)continue;const We=Oe.buffer,He=Oe.type,Pe=Oe.bytesPerElement,W=He===e.INT||He===e.UNSIGNED_INT||se.gpuType===la;if(se.isInterleavedBufferAttribute){const $=se.data,ce=$.stride,be=se.offset;if($.isInstancedInterleavedBuffer){for(let me=0;me<G.locationSize;me++)c(G.location+me,$.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<G.locationSize;me++)f(G.location+me);e.bindBuffer(e.ARRAY_BUFFER,We);for(let me=0;me<G.locationSize;me++)w(G.location+me,Te/G.locationSize,He,Se,ce*Pe,(be+Te/G.locationSize*me)*Pe,W)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)c(G.location+$,se.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<G.locationSize;$++)f(G.location+$);e.bindBuffer(e.ARRAY_BUFFER,We);for(let $=0;$<G.locationSize;$++)w(G.location+$,Te/G.locationSize,He,Se,Te*Pe,Te/G.locationSize*$*Pe,W)}}else if(z!==void 0){const Se=z[q];if(Se!==void 0)switch(Se.length){case 2:e.vertexAttrib2fv(G.location,Se);break;case 3:e.vertexAttrib3fv(G.location,Se);break;case 4:e.vertexAttrib4fv(G.location,Se);break;default:e.vertexAttrib1fv(G.location,Se)}}}}C()}function L(){N();for(const v in i){const P=i[v];for(const O in P){const Y=P[O];for(const k in Y)m(Y[k].object),delete Y[k];delete P[O]}delete i[v]}}function b(v){if(i[v.id]===void 0)return;const P=i[v.id];for(const O in P){const Y=P[O];for(const k in Y)m(Y[k].object),delete Y[k];delete P[O]}delete i[v.id]}function y(v){for(const P in i){const O=i[P];if(O[v.id]===void 0)continue;const Y=O[v.id];for(const k in Y)m(Y[k].object),delete Y[k];delete O[v.id]}}function N(){_(),o=!0,r!==a&&(r=a,h(r.object))}function _(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:N,resetDefaultState:_,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfProgram:y,initAttributes:T,enableAttribute:f,disableUnusedAttributes:C}}function Xl(e,t,n){let i;function a(h){i=h}function r(h,m){e.drawArrays(i,h,m),n.update(m,i,1)}function o(h,m,d){d!==0&&(e.drawArraysInstanced(i,h,m,d),n.update(m,i,d))}function s(h,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,m,0,d);let g=0;for(let A=0;A<d;A++)g+=m[A];n.update(g,i,1)}function p(h,m,d,S){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let A=0;A<h.length;A++)o(h[A],m[A],S[A]);else{g.multiDrawArraysInstancedWEBGL(i,h,0,m,0,S,0,d);let A=0;for(let T=0;T<d;T++)A+=m[T]*S[T];n.update(A,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=p}function Yl(e,t,n,i){let a;function r(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(y){return!(y!==wt&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(y){const N=y===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Yt&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==kt&&!N)}function p(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp";const m=p(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const d=n.logarithmicDepthBuffer===!0,S=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),C=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=A>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:p,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:S,maxTextures:g,maxVertexTextures:A,maxTextureSize:T,maxCubemapSize:f,maxAttributes:c,maxVertexUniforms:C,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:L,maxSamples:b}}function Kl(e){const t=this;let n=null,i=0,a=!1,r=!1;const o=new mo,s=new ze,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(d,S){const g=d.length!==0||S||i!==0||a;return a=S,i=d.length,g},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,S){n=m(d,S,0)},this.setState=function(d,S,g){const A=d.clippingPlanes,T=d.clipIntersection,f=d.clipShadows,c=e.get(d);if(!a||A===null||A.length===0||r&&!f)r?m(null):h();else{const C=r?0:i,w=C*4;let M=c.clippingState||null;p.value=M,M=m(A,S,w,g);for(let L=0;L!==w;++L)M[L]=n[L];c.clippingState=M,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=C}};function h(){p.value!==n&&(p.value=n,p.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function m(d,S,g,A){const T=d!==null?d.length:0;let f=null;if(T!==0){if(f=p.value,A!==!0||f===null){const c=g+T*4,C=S.matrixWorldInverse;s.getNormalMatrix(C),(f===null||f.length<c)&&(f=new Float32Array(c));for(let w=0,M=g;w!==T;++w,M+=4)o.copy(d[w]).applyMatrix4(C,s),o.normal.toArray(f,M),f[M+3]=o.constant}p.value=f,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,f}}function ql(e){let t=new WeakMap;function n(o,s){return s===ci?o.mapping=_n:s===li&&(o.mapping=tn),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===ci||s===li)if(t.has(o)){const p=t.get(o).texture;return n(p,o.mapping)}else{const p=o.image;if(p&&p.height>0){const h=new Uo(p.height);return h.fromEquirectangularTexture(e,o),t.set(o,h),o.addEventListener("dispose",a),n(h.texture,o.mapping)}else return null}}return o}function a(o){const s=o.target;s.removeEventListener("dispose",a);const p=t.get(s);p!==void 0&&(t.delete(s),p.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Jt=4,pr=[.125,.215,.35,.446,.526,.582],Vt=20,Xn=new Io,hr=new Qe;let Yn=null,Kn=0,qn=0,$n=!1;const Gt=(1+Math.sqrt(5))/2,Zt=1/Gt,mr=[new Ge(-Gt,Zt,0),new Ge(Gt,Zt,0),new Ge(-Zt,0,Gt),new Ge(Zt,0,Gt),new Ge(0,Gt,-Zt),new Ge(0,Gt,Zt),new Ge(-1,1,-1),new Ge(1,1,-1),new Ge(-1,1,1),new Ge(1,1,1)],$l=new Ge;class _r{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,a=100,r={}){const{size:o=256,position:s=$l}=r;Yn=this._renderer.getRenderTarget(),Kn=this._renderer.getActiveCubeFace(),qn=this._renderer.getActiveMipmapLevel(),$n=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,i,a,p,s),n>0&&this._blur(p,0,0,n),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Er(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yn,Kn,qn),this._renderer.xr.enabled=$n,t.scissorTest=!1,Sn(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===_n||t.mapping===tn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yn=this._renderer.getRenderTarget(),Kn=this._renderer.getActiveCubeFace(),qn=this._renderer.getActiveMipmapLevel(),$n=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:yn,format:wt,colorSpace:Dn,depthBuffer:!1},a=gr(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gr(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zl(r)),this._blurMaterial=Ql(r,t,n)}return a}_compileMaterial(t){const n=new Dt(this._lodPlanes[0],t);this._renderer.compile(n,Xn)}_sceneToCubeUV(t,n,i,a,r){const p=new Tn(90,1,n,i),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],d=this._renderer,S=d.autoClear,g=d.toneMapping;d.getClearColor(hr),d.toneMapping=It,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(a),d.clearDepth(),d.setRenderTarget(null));const T=new No({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),f=new Dt(new Ei,T);let c=!1;const C=t.background;C?C.isColor&&(T.color.copy(C),t.background=null,c=!0):(T.color.copy(hr),c=!0);for(let w=0;w<6;w++){const M=w%3;M===0?(p.up.set(0,h[w],0),p.position.set(r.x,r.y,r.z),p.lookAt(r.x+m[w],r.y,r.z)):M===1?(p.up.set(0,0,h[w]),p.position.set(r.x,r.y,r.z),p.lookAt(r.x,r.y+m[w],r.z)):(p.up.set(0,h[w],0),p.position.set(r.x,r.y,r.z),p.lookAt(r.x,r.y,r.z+m[w]));const L=this._cubeSize;Sn(a,M*L,w>2?L:0,L,L),d.setRenderTarget(a),c&&d.render(f,p),d.render(t,p)}f.geometry.dispose(),f.material.dispose(),d.toneMapping=g,d.autoClear=S,t.background=C}_textureToCubeUV(t,n){const i=this._renderer,a=t.mapping===_n||t.mapping===tn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Er()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vr());const r=a?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=t;const p=this._cubeSize;Sn(n,0,0,3*p,2*p),i.setRenderTarget(n),i.render(o,Xn)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=mr[(a-r-1)%mr.length];this._blur(t,r-1,r,o,s)}n.autoClear=i}_blur(t,n,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,a,"latitudinal",r),this._halfBlur(o,t,i,i,a,"longitudinal",r)}_halfBlur(t,n,i,a,r,o,s){const p=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,d=new Dt(this._lodPlanes[a],h),S=h.uniforms,g=this._sizeLods[i]-1,A=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Vt-1),T=r/A,f=isFinite(r)?1+Math.floor(m*T):Vt;f>Vt&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Vt}`);const c=[];let C=0;for(let y=0;y<Vt;++y){const N=y/T,_=Math.exp(-N*N/2);c.push(_),y===0?C+=_:y<f&&(C+=2*_)}for(let y=0;y<c.length;y++)c[y]=c[y]/C;S.envMap.value=t.texture,S.samples.value=f,S.weights.value=c,S.latitudinal.value=o==="latitudinal",s&&(S.poleAxis.value=s);const{_lodMax:w}=this;S.dTheta.value=A,S.mipInt.value=w-i;const M=this._sizeLods[a],L=3*M*(a>w-Jt?a-w+Jt:0),b=4*(this._cubeSize-M);Sn(n,L,b,3*M,2*M),p.setRenderTarget(n),p.render(d,Xn)}}function Zl(e){const t=[],n=[],i=[];let a=e;const r=e-Jt+1+pr.length;for(let o=0;o<r;o++){const s=Math.pow(2,a);n.push(s);let p=1/s;o>e-Jt?p=pr[o-e+Jt-1]:o===0&&(p=0),i.push(p);const h=1/(s-2),m=-h,d=1+h,S=[m,m,d,m,d,d,m,m,d,d,m,d],g=6,A=6,T=3,f=2,c=1,C=new Float32Array(T*A*g),w=new Float32Array(f*A*g),M=new Float32Array(c*A*g);for(let b=0;b<g;b++){const y=b%3*2/3-1,N=b>2?0:-1,_=[y,N,0,y+2/3,N,0,y+2/3,N+1,0,y,N,0,y+2/3,N+1,0,y,N+1,0];C.set(_,T*A*b),w.set(S,f*A*b);const v=[b,b,b,b,b,b];M.set(v,c*A*b)}const L=new vi;L.setAttribute("position",new vt(C,T)),L.setAttribute("uv",new vt(w,f)),L.setAttribute("faceIndex",new vt(M,c)),t.push(L),a>Jt&&a--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function gr(e,t,n){const i=new en(e,t,n);return i.texture.mapping=In,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sn(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function Ql(e,t,n){const i=new Float32Array(Vt),a=new Ge(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Vt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Si(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wt,depthTest:!1,depthWrite:!1})}function vr(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Si(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wt,depthTest:!1,depthWrite:!1})}function Er(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Si(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wt,depthTest:!1,depthWrite:!1})}function Si(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jl(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const p=s.mapping,h=p===ci||p===li,m=p===_n||p===tn;if(h||m){let d=t.get(s);const S=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==S)return n===null&&(n=new _r(e)),d=h?n.fromEquirectangular(s,d):n.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),d.texture;if(d!==void 0)return d.texture;{const g=s.image;return h&&g&&g.height>0||m&&g&&a(g)?(n===null&&(n=new _r(e)),d=h?n.fromEquirectangular(s):n.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),s.addEventListener("dispose",r),d.texture):null}}}return s}function a(s){let p=0;const h=6;for(let m=0;m<h;m++)s[m]!==void 0&&p++;return p===h}function r(s){const p=s.target;p.removeEventListener("dispose",r);const h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function jl(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&ei("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function ef(e,t,n,i){const a={},r=new WeakMap;function o(d){const S=d.target;S.index!==null&&t.remove(S.index);for(const A in S.attributes)t.remove(S.attributes[A]);S.removeEventListener("dispose",o),delete a[S.id];const g=r.get(S);g&&(t.remove(g),r.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,n.memory.geometries--}function s(d,S){return a[S.id]===!0||(S.addEventListener("dispose",o),a[S.id]=!0,n.memory.geometries++),S}function p(d){const S=d.attributes;for(const g in S)t.update(S[g],e.ARRAY_BUFFER)}function h(d){const S=[],g=d.index,A=d.attributes.position;let T=0;if(g!==null){const C=g.array;T=g.version;for(let w=0,M=C.length;w<M;w+=3){const L=C[w+0],b=C[w+1],y=C[w+2];S.push(L,b,b,y,y,L)}}else if(A!==void 0){const C=A.array;T=A.version;for(let w=0,M=C.length/3-1;w<M;w+=3){const L=w+0,b=w+1,y=w+2;S.push(L,b,b,y,y,L)}}else return;const f=new(Bo(S)?Fo:Oo)(S,1);f.version=T;const c=r.get(d);c&&t.remove(c),r.set(d,f)}function m(d){const S=r.get(d);if(S){const g=d.index;g!==null&&S.version<g.version&&h(d)}else h(d);return r.get(d)}return{get:s,update:p,getWireframeAttribute:m}}function tf(e,t,n){let i;function a(S){i=S}let r,o;function s(S){r=S.type,o=S.bytesPerElement}function p(S,g){e.drawElements(i,g,r,S*o),n.update(g,i,1)}function h(S,g,A){A!==0&&(e.drawElementsInstanced(i,g,r,S*o,A),n.update(g,i,A))}function m(S,g,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,S,0,A);let f=0;for(let c=0;c<A;c++)f+=g[c];n.update(f,i,1)}function d(S,g,A,T){if(A===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let c=0;c<S.length;c++)h(S[c]/o,g[c],T[c]);else{f.multiDrawElementsInstancedWEBGL(i,g,0,r,S,0,T,0,A);let c=0;for(let C=0;C<A;C++)c+=g[C]*T[C];n.update(c,i,1)}}this.setMode=a,this.setIndex=s,this.render=p,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=d}function nf(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,s){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=s*(r/3);break;case e.LINES:n.lines+=s*(r/2);break;case e.LINE_STRIP:n.lines+=s*(r-1);break;case e.LINE_LOOP:n.lines+=s*r;break;case e.POINTS:n.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function rf(e,t,n){const i=new WeakMap,a=new ht;function r(o,s,p){const h=o.morphTargetInfluences,m=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=m!==void 0?m.length:0;let S=i.get(s);if(S===void 0||S.count!==d){let _=function(){y.dispose(),i.delete(s),s.removeEventListener("dispose",_)};S!==void 0&&S.texture.dispose();const g=s.morphAttributes.position!==void 0,A=s.morphAttributes.normal!==void 0,T=s.morphAttributes.color!==void 0,f=s.morphAttributes.position||[],c=s.morphAttributes.normal||[],C=s.morphAttributes.color||[];let w=0;g===!0&&(w=1),A===!0&&(w=2),T===!0&&(w=3);let M=s.attributes.position.count*w,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const b=new Float32Array(M*L*4*d),y=new pa(b,M,L,d);y.type=kt,y.needsUpdate=!0;const N=w*4;for(let v=0;v<d;v++){const P=f[v],O=c[v],Y=C[v],k=M*L*4*v;for(let V=0;V<P.count;V++){const z=V*N;g===!0&&(a.fromBufferAttribute(P,V),b[k+z+0]=a.x,b[k+z+1]=a.y,b[k+z+2]=a.z,b[k+z+3]=0),A===!0&&(a.fromBufferAttribute(O,V),b[k+z+4]=a.x,b[k+z+5]=a.y,b[k+z+6]=a.z,b[k+z+7]=0),T===!0&&(a.fromBufferAttribute(Y,V),b[k+z+8]=a.x,b[k+z+9]=a.y,b[k+z+10]=a.z,b[k+z+11]=Y.itemSize===4?a.w:1)}}S={count:d,texture:y,size:new mt(M,L)},i.set(s,S),s.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let T=0;T<h.length;T++)g+=h[T];const A=s.morphTargetsRelative?1:1-g;p.getUniforms().setValue(e,"morphTargetBaseInfluence",A),p.getUniforms().setValue(e,"morphTargetInfluences",h)}p.getUniforms().setValue(e,"morphTargetsTexture",S.texture,n),p.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:r}}function af(e,t,n,i){let a=new WeakMap;function r(p){const h=i.render.frame,m=p.geometry,d=t.get(p,m);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),p.isInstancedMesh&&(p.hasEventListener("dispose",s)===!1&&p.addEventListener("dispose",s),a.get(p)!==h&&(n.update(p.instanceMatrix,e.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,e.ARRAY_BUFFER),a.set(p,h))),p.isSkinnedMesh){const S=p.skeleton;a.get(S)!==h&&(S.update(),a.set(S,h))}return d}function o(){a=new WeakMap}function s(p){const h=p.target;h.removeEventListener("dispose",s),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:o}}const va=new Zo,Sr=new Jr(1,1),Ea=new pa,Sa=new $o,Ma=new qo,Mr=[],Tr=[],xr=new Float32Array(16),Ar=new Float32Array(9),Rr=new Float32Array(4);function nn(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let r=Mr[a];if(r===void 0&&(r=new Float32Array(a),Mr[a]=r),t!==0){i.toArray(r,0);for(let o=1,s=0;o!==t;++o)s+=n,e[o].toArray(r,s)}return r}function ot(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function st(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Nn(e,t){let n=Tr[t];n===void 0&&(n=new Int32Array(t),Tr[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function of(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ot(n,t))return;e.uniform2fv(this.addr,t),st(n,t)}}function cf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ot(n,t))return;e.uniform3fv(this.addr,t),st(n,t)}}function lf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ot(n,t))return;e.uniform4fv(this.addr,t),st(n,t)}}function ff(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ot(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),st(n,t)}else{if(ot(n,i))return;Rr.set(i),e.uniformMatrix2fv(this.addr,!1,Rr),st(n,i)}}function uf(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ot(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),st(n,t)}else{if(ot(n,i))return;Ar.set(i),e.uniformMatrix3fv(this.addr,!1,Ar),st(n,i)}}function df(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ot(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),st(n,t)}else{if(ot(n,i))return;xr.set(i),e.uniformMatrix4fv(this.addr,!1,xr),st(n,i)}}function pf(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ot(n,t))return;e.uniform2iv(this.addr,t),st(n,t)}}function mf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ot(n,t))return;e.uniform3iv(this.addr,t),st(n,t)}}function _f(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ot(n,t))return;e.uniform4iv(this.addr,t),st(n,t)}}function gf(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ot(n,t))return;e.uniform2uiv(this.addr,t),st(n,t)}}function Ef(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ot(n,t))return;e.uniform3uiv(this.addr,t),st(n,t)}}function Sf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ot(n,t))return;e.uniform4uiv(this.addr,t),st(n,t)}}function Mf(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(Sr.compareFunction=ia,r=Sr):r=va,n.setTexture2D(t||r,a)}function Tf(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||Sa,a)}function xf(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||Ma,a)}function Af(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||Ea,a)}function Rf(e){switch(e){case 5126:return of;case 35664:return sf;case 35665:return cf;case 35666:return lf;case 35674:return ff;case 35675:return uf;case 35676:return df;case 5124:case 35670:return pf;case 35667:case 35671:return hf;case 35668:case 35672:return mf;case 35669:case 35673:return _f;case 5125:return gf;case 36294:return vf;case 36295:return Ef;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return Tf;case 35680:case 36300:case 36308:case 36293:return xf;case 36289:case 36303:case 36311:case 36292:return Af}}function bf(e,t){e.uniform1fv(this.addr,t)}function Cf(e,t){const n=nn(t,this.size,2);e.uniform2fv(this.addr,n)}function wf(e,t){const n=nn(t,this.size,3);e.uniform3fv(this.addr,n)}function Pf(e,t){const n=nn(t,this.size,4);e.uniform4fv(this.addr,n)}function Uf(e,t){const n=nn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Lf(e,t){const n=nn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yf(e,t){const n=nn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Df(e,t){e.uniform1iv(this.addr,t)}function If(e,t){e.uniform2iv(this.addr,t)}function Nf(e,t){e.uniform3iv(this.addr,t)}function Ff(e,t){e.uniform4iv(this.addr,t)}function Of(e,t){e.uniform1uiv(this.addr,t)}function Bf(e,t){e.uniform2uiv(this.addr,t)}function Gf(e,t){e.uniform3uiv(this.addr,t)}function Hf(e,t){e.uniform4uiv(this.addr,t)}function Vf(e,t,n){const i=this.cache,a=t.length,r=Nn(n,a);ot(i,r)||(e.uniform1iv(this.addr,r),st(i,r));for(let o=0;o!==a;++o)n.setTexture2D(t[o]||va,r[o])}function zf(e,t,n){const i=this.cache,a=t.length,r=Nn(n,a);ot(i,r)||(e.uniform1iv(this.addr,r),st(i,r));for(let o=0;o!==a;++o)n.setTexture3D(t[o]||Sa,r[o])}function kf(e,t,n){const i=this.cache,a=t.length,r=Nn(n,a);ot(i,r)||(e.uniform1iv(this.addr,r),st(i,r));for(let o=0;o!==a;++o)n.setTextureCube(t[o]||Ma,r[o])}function Wf(e,t,n){const i=this.cache,a=t.length,r=Nn(n,a);ot(i,r)||(e.uniform1iv(this.addr,r),st(i,r));for(let o=0;o!==a;++o)n.setTexture2DArray(t[o]||Ea,r[o])}function Xf(e){switch(e){case 5126:return bf;case 35664:return Cf;case 35665:return wf;case 35666:return Pf;case 35674:return Uf;case 35675:return Lf;case 35676:return yf;case 5124:case 35670:return Df;case 35667:case 35671:return If;case 35668:case 35672:return Nf;case 35669:case 35673:return Ff;case 5125:return Of;case 36294:return Bf;case 36295:return Gf;case 36296:return Hf;case 35678:case 36198:case 36298:case 36306:case 35682:return Vf;case 35679:case 36299:case 36307:return zf;case 35680:case 36300:case 36308:case 36293:return kf;case 36289:case 36303:case 36311:case 36292:return Wf}}class Yf{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Rf(n.type)}}class Kf{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Xf(n.type)}}class qf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const s=a[r];s.setValue(t,n[s.id],i)}}}const Zn=/(\w+)(\])?(\[|\.)?/g;function br(e,t){e.seq.push(t),e.map[t.id]=t}function $f(e,t,n){const i=e.name,a=i.length;for(Zn.lastIndex=0;;){const r=Zn.exec(i),o=Zn.lastIndex;let s=r[1];const p=r[2]==="]",h=r[3];if(p&&(s=s|0),h===void 0||h==="["&&o+2===a){br(n,h===void 0?new Yf(s,e,t):new Kf(s,e,t));break}else{let d=n.map[s];d===void 0&&(d=new qf(s),br(n,d)),n=d}}}class Rn{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=t.getActiveUniform(n,a),o=t.getUniformLocation(n,r.name);$f(r,o,this)}}setValue(t,n,i,a){const r=this.map[n];r!==void 0&&r.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let r=0,o=n.length;r!==o;++r){const s=n[r],p=i[s.id];p.needsUpdate!==!1&&s.setValue(t,p.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,r=t.length;a!==r;++a){const o=t[a];o.id in n&&i.push(o)}return i}}function Cr(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const Zf=37297;let Qf=0;function Jf(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=a;o<r;o++){const s=o+1;i.push(`${s===t?">":" "} ${s}: ${n[o]}`)}return i.join(`
`)}const wr=new ze;function jf(e){rt._getMatrix(wr,rt.workingColorSpace,e);const t=`mat3( ${wr.elements.map(n=>n.toFixed(4))} )`;switch(rt.getTransfer(e)){case _a:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Pr(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const s=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Jf(e.getShaderSource(t),s)}else return r}function eu(e,t){const n=jf(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function tu(e,t){let n;switch(t){case Ko:n="Linear";break;case Yo:n="Reinhard";break;case Xo:n="Cineon";break;case Wo:n="ACESFilmic";break;case ko:n="AgX";break;case zo:n="Neutral";break;case Vo:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Mn=new Ge;function nu(){rt.getLuminanceCoefficients(Mn);const e=Mn.x.toFixed(4),t=Mn.y.toFixed(4),n=Mn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function ru(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function au(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(t,a),o=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:s}}return n}function fn(e){return e!==""}function Ur(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ou=/^[ \t]*#include +<([\w\d./]+)>/gm;function ui(e){return e.replace(ou,cu)}const su=new Map;function cu(e,t){let n=Ie[t];if(n===void 0){const i=su.get(t);if(i!==void 0)n=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ui(n)}const lu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yr(e){return e.replace(lu,fu)}function fu(e,t,n,i){let a="";for(let r=parseInt(t);r<parseInt(n);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Dr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function uu(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ra?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ho?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Lt&&(t="SHADOWMAP_TYPE_VSM"),t}function du(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case _n:case tn:t="ENVMAP_TYPE_CUBE";break;case In:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pu(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case tn:t="ENVMAP_MODE_REFRACTION";break}return t}function hu(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case es:t="ENVMAP_BLENDING_MULTIPLY";break;case jo:t="ENVMAP_BLENDING_MIX";break;case Jo:t="ENVMAP_BLENDING_ADD";break}return t}function mu(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function _u(e,t,n,i){const a=e.getContext(),r=n.defines;let o=n.vertexShader,s=n.fragmentShader;const p=uu(n),h=du(n),m=pu(n),d=hu(n),S=mu(n),g=iu(n),A=ru(r),T=a.createProgram();let f,c,C=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,A].filter(fn).join(`
`),f.length>0&&(f+=`
`),c=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,A].filter(fn).join(`
`),c.length>0&&(c+=`
`)):(f=[Dr(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,A,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),c=[Dr(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,A,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+m:"",n.envMap?"#define "+d:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==It?"#define TONE_MAPPING":"",n.toneMapping!==It?Ie.tonemapping_pars_fragment:"",n.toneMapping!==It?tu("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,eu("linearToOutputTexel",n.outputColorSpace),nu(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(fn).join(`
`)),o=ui(o),o=Ur(o,n),o=Lr(o,n),s=ui(s),s=Ur(s,n),s=Lr(s,n),o=yr(o),s=yr(s),n.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,c=["#define varying in",n.glslVersion===ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const w=C+f+o,M=C+c+s,L=Cr(a,a.VERTEX_SHADER,w),b=Cr(a,a.FRAGMENT_SHADER,M);a.attachShader(T,L),a.attachShader(T,b),n.index0AttributeName!==void 0?a.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(T,0,"position"),a.linkProgram(T);function y(P){if(e.debug.checkShaderErrors){const O=a.getProgramInfoLog(T)||"",Y=a.getShaderInfoLog(L)||"",k=a.getShaderInfoLog(b)||"",V=O.trim(),z=Y.trim(),q=k.trim();let G=!0,se=!0;if(a.getProgramParameter(T,a.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,T,L,b);else{const Se=Pr(a,L,"vertex"),Te=Pr(a,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(T,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+Se+`
`+Te)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||q==="")&&(se=!1);se&&(P.diagnostics={runnable:G,programLog:V,vertexShader:{log:z,prefix:f},fragmentShader:{log:q,prefix:c}})}a.deleteShader(L),a.deleteShader(b),N=new Rn(a,T),_=au(a,T)}let N;this.getUniforms=function(){return N===void 0&&y(this),N};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=a.getProgramParameter(T,Zf)),v},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Qf++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=L,this.fragmentShader=b,this}let gu=0;class vu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Eu(t),n.set(t,i)),i}}class Eu{constructor(t){this.id=gu++,this.code=t,this.usedTimes=0}}function Su(e,t,n,i,a,r,o){const s=new Go,p=new vu,h=new Set,m=[],d=a.logarithmicDepthBuffer,S=a.vertexTextures;let g=a.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(_){return h.add(_),_===0?"uv":`uv${_}`}function f(_,v,P,O,Y){const k=O.fog,V=Y.geometry,z=_.isMeshStandardMaterial?O.environment:null,q=(_.isMeshStandardMaterial?n:t).get(_.envMap||z),G=q&&q.mapping===In?q.image.height:null,se=A[_.type];_.precision!==null&&(g=a.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Te=Se!==void 0?Se.length:0;let Oe=0;V.morphAttributes.position!==void 0&&(Oe=1),V.morphAttributes.normal!==void 0&&(Oe=2),V.morphAttributes.color!==void 0&&(Oe=3);let We,He,Pe,W;if(se){const ke=bt[se];We=ke.vertexShader,He=ke.fragmentShader}else We=_.vertexShader,He=_.fragmentShader,p.update(_),Pe=p.getVertexShaderID(_),W=p.getFragmentShaderID(_);const $=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),be=Y.isInstancedMesh===!0,me=Y.isBatchedMesh===!0,Ne=!!_.map,at=!!_.matcap,x=!!q,Xe=!!_.aoMap,Le=!!_.lightMap,Ce=!!_.bumpMap,pe=!!_.normalMap,je=!!_.displacementMap,he=!!_.emissiveMap,De=!!_.metalnessMap,ct=!!_.roughnessMap,it=_.anisotropy>0,E=_.clearcoat>0,l=_.dispersion>0,I=_.iridescence>0,X=_.sheen>0,Z=_.transmission>0,H=it&&!!_.anisotropyMap,Ee=E&&!!_.clearcoatMap,te=E&&!!_.clearcoatNormalMap,_e=E&&!!_.clearcoatRoughnessMap,ge=I&&!!_.iridescenceMap,j=I&&!!_.iridescenceThicknessMap,oe=X&&!!_.sheenColorMap,Re=X&&!!_.sheenRoughnessMap,ve=!!_.specularMap,re=!!_.specularColorMap,ye=!!_.specularIntensityMap,R=Z&&!!_.transmissionMap,ee=Z&&!!_.thicknessMap,ne=!!_.gradientMap,fe=!!_.alphaMap,Q=_.alphaTest>0,K=!!_.alphaHash,de=!!_.extensions;let Ue=It;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ue=e.toneMapping);const qe={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:He,defines:_.defines,customVertexShaderID:Pe,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:me,batchingColor:me&&Y._colorsTexture!==null,instancing:be,instancingColor:be&&Y.instanceColor!==null,instancingMorph:be&&Y.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Dn,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:at,envMap:x,envMapMode:x&&q.mapping,envMapCubeUVHeight:G,aoMap:Xe,lightMap:Le,bumpMap:Ce,normalMap:pe,displacementMap:S&&je,emissiveMap:he,normalMapObjectSpace:pe&&_.normalMapType===Do,normalMapTangentSpace:pe&&_.normalMapType===yo,metalnessMap:De,roughnessMap:ct,anisotropy:it,anisotropyMap:H,clearcoat:E,clearcoatMap:Ee,clearcoatNormalMap:te,clearcoatRoughnessMap:_e,dispersion:l,iridescence:I,iridescenceMap:ge,iridescenceThicknessMap:j,sheen:X,sheenColorMap:oe,sheenRoughnessMap:Re,specularMap:ve,specularColorMap:re,specularIntensityMap:ye,transmission:Z,transmissionMap:R,thicknessMap:ee,gradientMap:ne,opaque:_.transparent===!1&&_.blending===An&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:Q,alphaHash:K,combine:_.combine,mapUv:Ne&&T(_.map.channel),aoMapUv:Xe&&T(_.aoMap.channel),lightMapUv:Le&&T(_.lightMap.channel),bumpMapUv:Ce&&T(_.bumpMap.channel),normalMapUv:pe&&T(_.normalMap.channel),displacementMapUv:je&&T(_.displacementMap.channel),emissiveMapUv:he&&T(_.emissiveMap.channel),metalnessMapUv:De&&T(_.metalnessMap.channel),roughnessMapUv:ct&&T(_.roughnessMap.channel),anisotropyMapUv:H&&T(_.anisotropyMap.channel),clearcoatMapUv:Ee&&T(_.clearcoatMap.channel),clearcoatNormalMapUv:te&&T(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&T(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&T(_.iridescenceMap.channel),iridescenceThicknessMapUv:j&&T(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&T(_.sheenColorMap.channel),sheenRoughnessMapUv:Re&&T(_.sheenRoughnessMap.channel),specularMapUv:ve&&T(_.specularMap.channel),specularColorMapUv:re&&T(_.specularColorMap.channel),specularIntensityMapUv:ye&&T(_.specularIntensityMap.channel),transmissionMapUv:R&&T(_.transmissionMap.channel),thicknessMapUv:ee&&T(_.thicknessMap.channel),alphaMapUv:fe&&T(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(pe||it),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!V.attributes.uv&&(Ne||fe),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:Y.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===Ze,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===Ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ct,flipSided:_.side===At,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:de&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&_.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=h.has(1),qe.vertexUv2s=h.has(2),qe.vertexUv3s=h.has(3),h.clear(),qe}function c(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)v.push(P),v.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(C(v,_),w(v,_),v.push(e.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function C(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function w(_,v){s.disableAll(),v.supportsVertexTextures&&s.enable(0),v.instancing&&s.enable(1),v.instancingColor&&s.enable(2),v.instancingMorph&&s.enable(3),v.matcap&&s.enable(4),v.envMap&&s.enable(5),v.normalMapObjectSpace&&s.enable(6),v.normalMapTangentSpace&&s.enable(7),v.clearcoat&&s.enable(8),v.iridescence&&s.enable(9),v.alphaTest&&s.enable(10),v.vertexColors&&s.enable(11),v.vertexAlphas&&s.enable(12),v.vertexUv1s&&s.enable(13),v.vertexUv2s&&s.enable(14),v.vertexUv3s&&s.enable(15),v.vertexTangents&&s.enable(16),v.anisotropy&&s.enable(17),v.alphaHash&&s.enable(18),v.batching&&s.enable(19),v.dispersion&&s.enable(20),v.batchingColor&&s.enable(21),v.gradientMap&&s.enable(22),_.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),_.push(s.mask)}function M(_){const v=A[_.type];let P;if(v){const O=bt[v];P=Lo.clone(O.uniforms)}else P=_.uniforms;return P}function L(_,v){let P;for(let O=0,Y=m.length;O<Y;O++){const k=m[O];if(k.cacheKey===v){P=k,++P.usedTimes;break}}return P===void 0&&(P=new _u(e,v,_,r),m.push(P)),P}function b(_){if(--_.usedTimes===0){const v=m.indexOf(_);m[v]=m[m.length-1],m.pop(),_.destroy()}}function y(_){p.remove(_)}function N(){p.dispose()}return{getParameters:f,getProgramCacheKey:c,getUniforms:M,acquireProgram:L,releaseProgram:b,releaseShaderCache:y,programs:m,dispose:N}}function Mu(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function a(o,s,p){e.get(o)[s]=p}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:r}}function Tu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Ir(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Nr(){const e=[];let t=0;const n=[],i=[],a=[];function r(){t=0,n.length=0,i.length=0,a.length=0}function o(d,S,g,A,T,f){let c=e[t];return c===void 0?(c={id:d.id,object:d,geometry:S,material:g,groupOrder:A,renderOrder:d.renderOrder,z:T,group:f},e[t]=c):(c.id=d.id,c.object=d,c.geometry=S,c.material=g,c.groupOrder=A,c.renderOrder=d.renderOrder,c.z=T,c.group=f),t++,c}function s(d,S,g,A,T,f){const c=o(d,S,g,A,T,f);g.transmission>0?i.push(c):g.transparent===!0?a.push(c):n.push(c)}function p(d,S,g,A,T,f){const c=o(d,S,g,A,T,f);g.transmission>0?i.unshift(c):g.transparent===!0?a.unshift(c):n.unshift(c)}function h(d,S){n.length>1&&n.sort(d||Tu),i.length>1&&i.sort(S||Ir),a.length>1&&a.sort(S||Ir)}function m(){for(let d=t,S=e.length;d<S;d++){const g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:a,init:r,push:s,unshift:p,finish:m,sort:h}}function xu(){let e=new WeakMap;function t(i,a){const r=e.get(i);let o;return r===void 0?(o=new Nr,e.set(i,[o])):a>=r.length?(o=new Nr,r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Au(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Ge,color:new Qe};break;case"SpotLight":n={position:new Ge,direction:new Ge,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Ge,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Ge,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new Ge,halfWidth:new Ge,halfHeight:new Ge};break}return e[t.id]=n,n}}}function Ru(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let bu=0;function Cu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function wu(e){const t=new Au,n=Ru(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new Ge);const a=new Ge,r=new Xt,o=new Xt;function s(h){let m=0,d=0,S=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let g=0,A=0,T=0,f=0,c=0,C=0,w=0,M=0,L=0,b=0,y=0;h.sort(Cu);for(let _=0,v=h.length;_<v;_++){const P=h[_],O=P.color,Y=P.intensity,k=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)m+=O.r*Y,d+=O.g*Y,S+=O.b*Y;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],Y);y++}else if(P.isDirectionalLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,G=n.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=P.shadow.matrix,C++}i.directional[g]=z,g++}else if(P.isSpotLight){const z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(O).multiplyScalar(Y),z.distance=k,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[T]=z;const q=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,q.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[T]=q.matrix,P.castShadow){const G=n.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[T]=G,i.spotShadowMap[T]=V,M++}T++}else if(P.isRectAreaLight){const z=t.get(P);z.color.copy(O).multiplyScalar(Y),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[f]=z,f++}else if(P.isPointLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const q=P.shadow,G=n.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[A]=G,i.pointShadowMap[A]=V,i.pointShadowMatrix[A]=P.shadow.matrix,w++}i.point[A]=z,A++}else if(P.isHemisphereLight){const z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(Y),z.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[c]=z,c++}}f>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=d,i.ambient[2]=S;const N=i.hash;(N.directionalLength!==g||N.pointLength!==A||N.spotLength!==T||N.rectAreaLength!==f||N.hemiLength!==c||N.numDirectionalShadows!==C||N.numPointShadows!==w||N.numSpotShadows!==M||N.numSpotMaps!==L||N.numLightProbes!==y)&&(i.directional.length=g,i.spot.length=T,i.rectArea.length=f,i.point.length=A,i.hemi.length=c,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+L-b,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=y,N.directionalLength=g,N.pointLength=A,N.spotLength=T,N.rectAreaLength=f,N.hemiLength=c,N.numDirectionalShadows=C,N.numPointShadows=w,N.numSpotShadows=M,N.numSpotMaps=L,N.numLightProbes=y,i.version=bu++)}function p(h,m){let d=0,S=0,g=0,A=0,T=0;const f=m.matrixWorldInverse;for(let c=0,C=h.length;c<C;c++){const w=h[c];if(w.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(f),d++}else if(w.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(f),g++}else if(w.isRectAreaLight){const M=i.rectArea[A];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(w.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),A++}else if(w.isPointLight){const M=i.point[S];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(f),S++}else if(w.isHemisphereLight){const M=i.hemi[T];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(f),T++}}}return{setup:s,setupView:p,state:i}}function Fr(e){const t=new wu(e),n=[],i=[];function a(m){h.camera=m,n.length=0,i.length=0}function r(m){n.push(m)}function o(m){i.push(m)}function s(){t.setup(n)}function p(m){t.setupView(n,m)}const h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:s,setupLightsView:p,pushLight:r,pushShadow:o}}function Pu(e){let t=new WeakMap;function n(a,r=0){const o=t.get(a);let s;return o===void 0?(s=new Fr(e),t.set(a,[s])):r>=o.length?(s=new Fr(e),o.push(s)):s=o[r],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const Uu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function yu(e,t,n){let i=new Zr;const a=new mt,r=new mt,o=new ht,s=new _o({depthPacking:go}),p=new vo,h={},m=n.maxTextureSize,d={[pn]:At,[At]:pn,[Ct]:Ct},S=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Uu,fragmentShader:Lu}),g=S.clone();g.defines.HORIZONTAL_PASS=1;const A=new vi;A.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Dt(A,S),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let c=this.type;this.render=function(b,y,N){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;const _=e.getRenderTarget(),v=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Wt),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const Y=c!==Lt&&this.type===Lt,k=c===Lt&&this.type!==Lt;for(let V=0,z=b.length;V<z;V++){const q=b[V],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const se=G.getFrameExtents();if(a.multiply(se),r.copy(G.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(r.x=Math.floor(m/se.x),a.x=r.x*se.x,G.mapSize.x=r.x),a.y>m&&(r.y=Math.floor(m/se.y),a.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||Y===!0||k===!0){const Te=this.type!==Lt?{minFilter:jt,magFilter:jt}:{};G.map!==null&&G.map.dispose(),G.map=new en(a.x,a.y,Te),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();const Se=G.getViewportCount();for(let Te=0;Te<Se;Te++){const Oe=G.getViewport(Te);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),O.viewport(o),G.updateMatrices(q,Te),i=G.getFrustum(),M(y,N,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Lt&&C(G,N),G.needsUpdate=!1}c=this.type,f.needsUpdate=!1,e.setRenderTarget(_,v,P)};function C(b,y){const N=t.update(T);S.defines.VSM_SAMPLES!==b.blurSamples&&(S.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,S.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new en(a.x,a.y)),S.uniforms.shadow_pass.value=b.map.texture,S.uniforms.resolution.value=b.mapSize,S.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(y,null,N,S,T,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value=b.mapSize,g.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(y,null,N,g,T,null)}function w(b,y,N,_){let v=null;const P=N.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)v=P;else if(v=N.isPointLight===!0?p:s,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const O=v.uuid,Y=y.uuid;let k=h[O];k===void 0&&(k={},h[O]=k);let V=k[Y];V===void 0&&(V=v.clone(),k[Y]=V,y.addEventListener("dispose",L)),v=V}if(v.visible=y.visible,v.wireframe=y.wireframe,_===Lt?v.side=y.shadowSide!==null?y.shadowSide:y.side:v.side=y.shadowSide!==null?y.shadowSide:d[y.side],v.alphaMap=y.alphaMap,v.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,v.map=y.map,v.clipShadows=y.clipShadows,v.clippingPlanes=y.clippingPlanes,v.clipIntersection=y.clipIntersection,v.displacementMap=y.displacementMap,v.displacementScale=y.displacementScale,v.displacementBias=y.displacementBias,v.wireframeLinewidth=y.wireframeLinewidth,v.linewidth=y.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const O=e.properties.get(v);O.light=N}return v}function M(b,y,N,_,v){if(b.visible===!1)return;if(b.layers.test(y.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===Lt)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld);const Y=t.update(b),k=b.material;if(Array.isArray(k)){const V=Y.groups;for(let z=0,q=V.length;z<q;z++){const G=V[z],se=k[G.materialIndex];if(se&&se.visible){const Se=w(b,se,_,v);b.onBeforeShadow(e,b,y,N,Y,Se,G),e.renderBufferDirect(N,null,Y,Se,b,G),b.onAfterShadow(e,b,y,N,Y,Se,G)}}}else if(k.visible){const V=w(b,k,_,v);b.onBeforeShadow(e,b,y,N,Y,V,null),e.renderBufferDirect(N,null,Y,V,b,null),b.onAfterShadow(e,b,y,N,Y,V,null)}}const O=b.children;for(let Y=0,k=O.length;Y<k;Y++)M(O[Y],y,N,_,v)}function L(b){b.target.removeEventListener("dispose",L);for(const N in h){const _=h[N],v=b.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}const Du={[si]:oi,[ai]:ni,[ri]:ti,[Cn]:ii,[oi]:si,[ni]:ai,[ti]:ri,[ii]:Cn};function Iu(e,t){function n(){let R=!1;const ee=new ht;let ne=null;const fe=new ht(0,0,0,0);return{setMask:function(Q){ne!==Q&&!R&&(e.colorMask(Q,Q,Q,Q),ne=Q)},setLocked:function(Q){R=Q},setClear:function(Q,K,de,Ue,qe){qe===!0&&(Q*=Ue,K*=Ue,de*=Ue),ee.set(Q,K,de,Ue),fe.equals(ee)===!1&&(e.clearColor(Q,K,de,Ue),fe.copy(ee))},reset:function(){R=!1,ne=null,fe.set(-1,0,0,0)}}}function i(){let R=!1,ee=!1,ne=null,fe=null,Q=null;return{setReversed:function(K){if(ee!==K){const de=t.get("EXT_clip_control");K?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),ee=K;const Ue=Q;Q=null,this.setClear(Ue)}},getReversed:function(){return ee},setTest:function(K){K?$(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(K){ne!==K&&!R&&(e.depthMask(K),ne=K)},setFunc:function(K){if(ee&&(K=Du[K]),fe!==K){switch(K){case si:e.depthFunc(e.NEVER);break;case oi:e.depthFunc(e.ALWAYS);break;case ai:e.depthFunc(e.LESS);break;case Cn:e.depthFunc(e.LEQUAL);break;case ri:e.depthFunc(e.EQUAL);break;case ii:e.depthFunc(e.GEQUAL);break;case ni:e.depthFunc(e.GREATER);break;case ti:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=K}},setLocked:function(K){R=K},setClear:function(K){Q!==K&&(ee&&(K=1-K),e.clearDepth(K),Q=K)},reset:function(){R=!1,ne=null,fe=null,Q=null,ee=!1}}}function a(){let R=!1,ee=null,ne=null,fe=null,Q=null,K=null,de=null,Ue=null,qe=null;return{setTest:function(ke){R||(ke?$(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!R&&(e.stencilMask(ke),ee=ke)},setFunc:function(ke,Pt,Rt){(ne!==ke||fe!==Pt||Q!==Rt)&&(e.stencilFunc(ke,Pt,Rt),ne=ke,fe=Pt,Q=Rt)},setOp:function(ke,Pt,Rt){(K!==ke||de!==Pt||Ue!==Rt)&&(e.stencilOp(ke,Pt,Rt),K=ke,de=Pt,Ue=Rt)},setLocked:function(ke){R=ke},setClear:function(ke){qe!==ke&&(e.clearStencil(ke),qe=ke)},reset:function(){R=!1,ee=null,ne=null,fe=null,Q=null,K=null,de=null,Ue=null,qe=null}}}const r=new n,o=new i,s=new a,p=new WeakMap,h=new WeakMap;let m={},d={},S=new WeakMap,g=[],A=null,T=!1,f=null,c=null,C=null,w=null,M=null,L=null,b=null,y=new Qe(0,0,0),N=0,_=!1,v=null,P=null,O=null,Y=null,k=null;const V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=q>=2);let se=null,Se={};const Te=e.getParameter(e.SCISSOR_BOX),Oe=e.getParameter(e.VIEWPORT),We=new ht().fromArray(Te),He=new ht().fromArray(Oe);function Pe(R,ee,ne,fe){const Q=new Uint8Array(4),K=e.createTexture();e.bindTexture(R,K),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let de=0;de<ne;de++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(ee,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,Q):e.texImage2D(ee+de,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Q);return K}const W={};W[e.TEXTURE_2D]=Pe(e.TEXTURE_2D,e.TEXTURE_2D,1),W[e.TEXTURE_CUBE_MAP]=Pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[e.TEXTURE_2D_ARRAY]=Pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),W[e.TEXTURE_3D]=Pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),s.setClear(0),$(e.DEPTH_TEST),o.setFunc(Cn),Ce(!1),pe(ar),$(e.CULL_FACE),Xe(Wt);function $(R){m[R]!==!0&&(e.enable(R),m[R]=!0)}function ce(R){m[R]!==!1&&(e.disable(R),m[R]=!1)}function be(R,ee){return d[R]!==ee?(e.bindFramebuffer(R,ee),d[R]=ee,R===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=ee),R===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=ee),!0):!1}function me(R,ee){let ne=g,fe=!1;if(R){ne=S.get(ee),ne===void 0&&(ne=[],S.set(ee,ne));const Q=R.textures;if(ne.length!==Q.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let K=0,de=Q.length;K<de;K++)ne[K]=e.COLOR_ATTACHMENT0+K;ne.length=Q.length,fe=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,fe=!0);fe&&e.drawBuffers(ne)}function Ne(R){return A!==R?(e.useProgram(R),A=R,!0):!1}const at={[an]:e.FUNC_ADD,[Xa]:e.FUNC_SUBTRACT,[Wa]:e.FUNC_REVERSE_SUBTRACT};at[ts]=e.MIN,at[ns]=e.MAX;const x={[oo]:e.ZERO,[ao]:e.ONE,[ro]:e.SRC_COLOR,[io]:e.SRC_ALPHA,[no]:e.SRC_ALPHA_SATURATE,[to]:e.DST_COLOR,[eo]:e.DST_ALPHA,[ja]:e.ONE_MINUS_SRC_COLOR,[Ja]:e.ONE_MINUS_SRC_ALPHA,[Qa]:e.ONE_MINUS_DST_COLOR,[Za]:e.ONE_MINUS_DST_ALPHA,[$a]:e.CONSTANT_COLOR,[qa]:e.ONE_MINUS_CONSTANT_COLOR,[Ka]:e.CONSTANT_ALPHA,[Ya]:e.ONE_MINUS_CONSTANT_ALPHA};function Xe(R,ee,ne,fe,Q,K,de,Ue,qe,ke){if(R===Wt){T===!0&&(ce(e.BLEND),T=!1);return}if(T===!1&&($(e.BLEND),T=!0),R!==Po){if(R!==f||ke!==_){if((c!==an||M!==an)&&(e.blendEquation(e.FUNC_ADD),c=an,M=an),ke)switch(R){case An:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFunc(e.ONE,e.ONE);break;case sr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case or:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case An:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case sr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case or:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}C=null,w=null,L=null,b=null,y.set(0,0,0),N=0,f=R,_=ke}return}Q=Q||ee,K=K||ne,de=de||fe,(ee!==c||Q!==M)&&(e.blendEquationSeparate(at[ee],at[Q]),c=ee,M=Q),(ne!==C||fe!==w||K!==L||de!==b)&&(e.blendFuncSeparate(x[ne],x[fe],x[K],x[de]),C=ne,w=fe,L=K,b=de),(Ue.equals(y)===!1||qe!==N)&&(e.blendColor(Ue.r,Ue.g,Ue.b,qe),y.copy(Ue),N=qe),f=R,_=!1}function Le(R,ee){R.side===Ct?ce(e.CULL_FACE):$(e.CULL_FACE);let ne=R.side===At;ee&&(ne=!ne),Ce(ne),R.blending===An&&R.transparent===!1?Xe(Wt):Xe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);const fe=R.stencilWrite;s.setTest(fe),fe&&(s.setMask(R.stencilWriteMask),s.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),s.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),he(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(R){v!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),v=R)}function pe(R){R!==Co?($(e.CULL_FACE),R!==P&&(R===ar?e.cullFace(e.BACK):R===wo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ce(e.CULL_FACE),P=R}function je(R){R!==O&&(z&&e.lineWidth(R),O=R)}function he(R,ee,ne){R?($(e.POLYGON_OFFSET_FILL),(Y!==ee||k!==ne)&&(e.polygonOffset(ee,ne),Y=ee,k=ne)):ce(e.POLYGON_OFFSET_FILL)}function De(R){R?$(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function ct(R){R===void 0&&(R=e.TEXTURE0+V-1),se!==R&&(e.activeTexture(R),se=R)}function it(R,ee,ne){ne===void 0&&(se===null?ne=e.TEXTURE0+V-1:ne=se);let fe=Se[ne];fe===void 0&&(fe={type:void 0,texture:void 0},Se[ne]=fe),(fe.type!==R||fe.texture!==ee)&&(se!==ne&&(e.activeTexture(ne),se=ne),e.bindTexture(R,ee||W[R]),fe.type=R,fe.texture=ee)}function E(){const R=Se[se];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function l(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function X(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Z(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _e(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ge(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function j(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function oe(R){We.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),We.copy(R))}function Re(R){He.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),He.copy(R))}function ve(R,ee){let ne=h.get(ee);ne===void 0&&(ne=new WeakMap,h.set(ee,ne));let fe=ne.get(R);fe===void 0&&(fe=e.getUniformBlockIndex(ee,R.name),ne.set(R,fe))}function re(R,ee){const fe=h.get(ee).get(R);p.get(ee)!==fe&&(e.uniformBlockBinding(ee,fe,R.__bindingPointIndex),p.set(ee,fe))}function ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},se=null,Se={},d={},S=new WeakMap,g=[],A=null,T=!1,f=null,c=null,C=null,w=null,M=null,L=null,b=null,y=new Qe(0,0,0),N=0,_=!1,v=null,P=null,O=null,Y=null,k=null,We.set(0,0,e.canvas.width,e.canvas.height),He.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),s.reset()}return{buffers:{color:r,depth:o,stencil:s},enable:$,disable:ce,bindFramebuffer:be,drawBuffers:me,useProgram:Ne,setBlending:Xe,setMaterial:Le,setFlipSided:Ce,setCullFace:pe,setLineWidth:je,setPolygonOffset:he,setScissorTest:De,activeTexture:ct,bindTexture:it,unbindTexture:E,compressedTexImage2D:l,compressedTexImage3D:I,texImage2D:ge,texImage3D:j,updateUBOMapping:ve,uniformBlockBinding:re,texStorage2D:te,texStorage3D:_e,texSubImage2D:X,texSubImage3D:Z,compressedTexSubImage2D:H,compressedTexSubImage3D:Ee,scissor:oe,viewport:Re,reset:ye}}function Nu(e,t,n,i,a,r,o){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,m=new WeakMap;let d;const S=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(E,l){return g?new OffscreenCanvas(E,l):Qo("canvas")}function T(E,l,I){let X=1;const Z=it(E);if((Z.width>I||Z.height>I)&&(X=I/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const H=Math.floor(X*Z.width),Ee=Math.floor(X*Z.height);d===void 0&&(d=A(H,Ee));const te=l?A(H,Ee):d;return te.width=H,te.height=Ee,te.getContext("2d").drawImage(E,0,0,H,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+H+"x"+Ee+")."),te}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function f(E){return E.generateMipmaps}function c(E){e.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(E,l,I,X,Z=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let H=l;if(l===e.RED&&(I===e.FLOAT&&(H=e.R32F),I===e.HALF_FLOAT&&(H=e.R16F),I===e.UNSIGNED_BYTE&&(H=e.R8)),l===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(H=e.R8UI),I===e.UNSIGNED_SHORT&&(H=e.R16UI),I===e.UNSIGNED_INT&&(H=e.R32UI),I===e.BYTE&&(H=e.R8I),I===e.SHORT&&(H=e.R16I),I===e.INT&&(H=e.R32I)),l===e.RG&&(I===e.FLOAT&&(H=e.RG32F),I===e.HALF_FLOAT&&(H=e.RG16F),I===e.UNSIGNED_BYTE&&(H=e.RG8)),l===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(H=e.RG8UI),I===e.UNSIGNED_SHORT&&(H=e.RG16UI),I===e.UNSIGNED_INT&&(H=e.RG32UI),I===e.BYTE&&(H=e.RG8I),I===e.SHORT&&(H=e.RG16I),I===e.INT&&(H=e.RG32I)),l===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(H=e.RGB8UI),I===e.UNSIGNED_SHORT&&(H=e.RGB16UI),I===e.UNSIGNED_INT&&(H=e.RGB32UI),I===e.BYTE&&(H=e.RGB8I),I===e.SHORT&&(H=e.RGB16I),I===e.INT&&(H=e.RGB32I)),l===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),I===e.UNSIGNED_INT&&(H=e.RGBA32UI),I===e.BYTE&&(H=e.RGBA8I),I===e.SHORT&&(H=e.RGBA16I),I===e.INT&&(H=e.RGBA32I)),l===e.RGB&&(I===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),l===e.RGBA){const Ee=Z?_a:rt.getTransfer(X);I===e.FLOAT&&(H=e.RGBA32F),I===e.HALF_FLOAT&&(H=e.RGBA16F),I===e.UNSIGNED_BYTE&&(H=Ee===Ze?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function M(E,l){let I;return E?l===null||l===mn||l===hn?I=e.DEPTH24_STENCIL8:l===kt?I=e.DEPTH32F_STENCIL8:l===wn&&(I=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===mn||l===hn?I=e.DEPTH_COMPONENT24:l===kt?I=e.DEPTH_COMPONENT32F:l===wn&&(I=e.DEPTH_COMPONENT16),I}function L(E,l){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==jt&&E.minFilter!==zt?Math.log2(Math.max(l.width,l.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?l.mipmaps.length:1}function b(E){const l=E.target;l.removeEventListener("dispose",b),N(l),l.isVideoTexture&&m.delete(l)}function y(E){const l=E.target;l.removeEventListener("dispose",y),v(l)}function N(E){const l=i.get(E);if(l.__webglInit===void 0)return;const I=E.source,X=S.get(I);if(X){const Z=X[l.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&_(E),Object.keys(X).length===0&&S.delete(I)}i.remove(E)}function _(E){const l=i.get(E);e.deleteTexture(l.__webglTexture);const I=E.source,X=S.get(I);delete X[l.__cacheKey],o.memory.textures--}function v(E){const l=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(l.__webglFramebuffer[X]))for(let Z=0;Z<l.__webglFramebuffer[X].length;Z++)e.deleteFramebuffer(l.__webglFramebuffer[X][Z]);else e.deleteFramebuffer(l.__webglFramebuffer[X]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[X])}else{if(Array.isArray(l.__webglFramebuffer))for(let X=0;X<l.__webglFramebuffer.length;X++)e.deleteFramebuffer(l.__webglFramebuffer[X]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let X=0;X<l.__webglColorRenderbuffer.length;X++)l.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[X]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}const I=E.textures;for(let X=0,Z=I.length;X<Z;X++){const H=i.get(I[X]);H.__webglTexture&&(e.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(I[X])}i.remove(E)}let P=0;function O(){P=0}function Y(){const E=P;return E>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+a.maxTextures),P+=1,E}function k(E){const l=[];return l.push(E.wrapS),l.push(E.wrapT),l.push(E.wrapR||0),l.push(E.magFilter),l.push(E.minFilter),l.push(E.anisotropy),l.push(E.internalFormat),l.push(E.format),l.push(E.type),l.push(E.generateMipmaps),l.push(E.premultiplyAlpha),l.push(E.flipY),l.push(E.unpackAlignment),l.push(E.colorSpace),l.join()}function V(E,l){const I=i.get(E);if(E.isVideoTexture&&De(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&I.__version!==E.version){const X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(I,E,l);return}}else E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+l)}function z(E,l){const I=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){W(I,E,l);return}n.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+l)}function q(E,l){const I=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){W(I,E,l);return}n.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+l)}function G(E,l){const I=i.get(E);if(E.version>0&&I.__version!==E.version){$(I,E,l);return}n.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+l)}const se={[ta]:e.REPEAT,[ea]:e.CLAMP_TO_EDGE,[jr]:e.MIRRORED_REPEAT},Se={[jt]:e.NEAREST,[na]:e.NEAREST_MIPMAP_NEAREST,[ln]:e.NEAREST_MIPMAP_LINEAR,[zt]:e.LINEAR,[xn]:e.LINEAR_MIPMAP_NEAREST,[Qt]:e.LINEAR_MIPMAP_LINEAR},Te={[ho]:e.NEVER,[po]:e.ALWAYS,[uo]:e.LESS,[ia]:e.LEQUAL,[fo]:e.EQUAL,[lo]:e.GEQUAL,[co]:e.GREATER,[so]:e.NOTEQUAL};function Oe(E,l){if(l.type===kt&&t.has("OES_texture_float_linear")===!1&&(l.magFilter===zt||l.magFilter===xn||l.magFilter===ln||l.magFilter===Qt||l.minFilter===zt||l.minFilter===xn||l.minFilter===ln||l.minFilter===Qt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,se[l.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,se[l.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,se[l.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,Se[l.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,Se[l.minFilter]),l.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Te[l.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===jt||l.minFilter!==ln&&l.minFilter!==Qt||l.type===kt&&t.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){const I=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,a.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function We(E,l){let I=!1;E.__webglInit===void 0&&(E.__webglInit=!0,l.addEventListener("dispose",b));const X=l.source;let Z=S.get(X);Z===void 0&&(Z={},S.set(X,Z));const H=k(l);if(H!==E.__cacheKey){Z[H]===void 0&&(Z[H]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),Z[H].usedTimes++;const Ee=Z[E.__cacheKey];Ee!==void 0&&(Z[E.__cacheKey].usedTimes--,Ee.usedTimes===0&&_(l)),E.__cacheKey=H,E.__webglTexture=Z[H].texture}return I}function He(E,l,I){return Math.floor(Math.floor(E/I)/l)}function Pe(E,l,I,X){const H=E.updateRanges;if(H.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,I,X,l.data);else{H.sort((j,oe)=>j.start-oe.start);let Ee=0;for(let j=1;j<H.length;j++){const oe=H[Ee],Re=H[j],ve=oe.start+oe.count,re=He(Re.start,l.width,4),ye=He(oe.start,l.width,4);Re.start<=ve+1&&re===ye&&He(Re.start+Re.count-1,l.width,4)===re?oe.count=Math.max(oe.count,Re.start+Re.count-oe.start):(++Ee,H[Ee]=Re)}H.length=Ee+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),_e=e.getParameter(e.UNPACK_SKIP_PIXELS),ge=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let j=0,oe=H.length;j<oe;j++){const Re=H[j],ve=Math.floor(Re.start/4),re=Math.ceil(Re.count/4),ye=ve%l.width,R=Math.floor(ve/l.width),ee=re,ne=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),n.texSubImage2D(e.TEXTURE_2D,0,ye,R,ee,ne,I,X,l.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),e.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function W(E,l,I){let X=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(X=e.TEXTURE_3D);const Z=We(E,l),H=l.source;n.bindTexture(X,E.__webglTexture,e.TEXTURE0+I);const Ee=i.get(H);if(H.version!==Ee.__version||Z===!0){n.activeTexture(e.TEXTURE0+I);const te=rt.getPrimaries(rt.workingColorSpace),_e=l.colorSpace===Ht?null:rt.getPrimaries(l.colorSpace),ge=l.colorSpace===Ht||te===_e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let j=T(l.image,!1,a.maxTextureSize);j=ct(l,j);const oe=r.convert(l.format,l.colorSpace),Re=r.convert(l.type);let ve=w(l.internalFormat,oe,Re,l.colorSpace,l.isVideoTexture);Oe(X,l);let re;const ye=l.mipmaps,R=l.isVideoTexture!==!0,ee=Ee.__version===void 0||Z===!0,ne=H.dataReady,fe=L(l,j);if(l.isDepthTexture)ve=M(l.format===bn,l.type),ee&&(R?n.texStorage2D(e.TEXTURE_2D,1,ve,j.width,j.height):n.texImage2D(e.TEXTURE_2D,0,ve,j.width,j.height,0,oe,Re,null));else if(l.isDataTexture)if(ye.length>0){R&&ee&&n.texStorage2D(e.TEXTURE_2D,fe,ve,ye[0].width,ye[0].height);for(let Q=0,K=ye.length;Q<K;Q++)re=ye[Q],R?ne&&n.texSubImage2D(e.TEXTURE_2D,Q,0,0,re.width,re.height,oe,Re,re.data):n.texImage2D(e.TEXTURE_2D,Q,ve,re.width,re.height,0,oe,Re,re.data);l.generateMipmaps=!1}else R?(ee&&n.texStorage2D(e.TEXTURE_2D,fe,ve,j.width,j.height),ne&&Pe(l,j,oe,Re)):n.texImage2D(e.TEXTURE_2D,0,ve,j.width,j.height,0,oe,Re,j.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){R&&ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,ve,ye[0].width,ye[0].height,j.depth);for(let Q=0,K=ye.length;Q<K;Q++)if(re=ye[Q],l.format!==wt)if(oe!==null)if(R){if(ne)if(l.layerUpdates.size>0){const de=fr(re.width,re.height,l.format,l.type);for(const Ue of l.layerUpdates){const qe=re.data.subarray(Ue*de/re.data.BYTES_PER_ELEMENT,(Ue+1)*de/re.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,Ue,re.width,re.height,1,oe,qe)}l.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,re.width,re.height,j.depth,oe,re.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,ve,re.width,re.height,j.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?ne&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,re.width,re.height,j.depth,oe,Re,re.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Q,ve,re.width,re.height,j.depth,0,oe,Re,re.data)}else{R&&ee&&n.texStorage2D(e.TEXTURE_2D,fe,ve,ye[0].width,ye[0].height);for(let Q=0,K=ye.length;Q<K;Q++)re=ye[Q],l.format!==wt?oe!==null?R?ne&&n.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,re.width,re.height,oe,re.data):n.compressedTexImage2D(e.TEXTURE_2D,Q,ve,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ne&&n.texSubImage2D(e.TEXTURE_2D,Q,0,0,re.width,re.height,oe,Re,re.data):n.texImage2D(e.TEXTURE_2D,Q,ve,re.width,re.height,0,oe,Re,re.data)}else if(l.isDataArrayTexture)if(R){if(ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,ve,j.width,j.height,j.depth),ne)if(l.layerUpdates.size>0){const Q=fr(j.width,j.height,l.format,l.type);for(const K of l.layerUpdates){const de=j.data.subarray(K*Q/j.data.BYTES_PER_ELEMENT,(K+1)*Q/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,j.width,j.height,1,oe,Re,de)}l.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,oe,Re,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ve,j.width,j.height,j.depth,0,oe,Re,j.data);else if(l.isData3DTexture)R?(ee&&n.texStorage3D(e.TEXTURE_3D,fe,ve,j.width,j.height,j.depth),ne&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,oe,Re,j.data)):n.texImage3D(e.TEXTURE_3D,0,ve,j.width,j.height,j.depth,0,oe,Re,j.data);else if(l.isFramebufferTexture){if(ee)if(R)n.texStorage2D(e.TEXTURE_2D,fe,ve,j.width,j.height);else{let Q=j.width,K=j.height;for(let de=0;de<fe;de++)n.texImage2D(e.TEXTURE_2D,de,ve,Q,K,0,oe,Re,null),Q>>=1,K>>=1}}else if(ye.length>0){if(R&&ee){const Q=it(ye[0]);n.texStorage2D(e.TEXTURE_2D,fe,ve,Q.width,Q.height)}for(let Q=0,K=ye.length;Q<K;Q++)re=ye[Q],R?ne&&n.texSubImage2D(e.TEXTURE_2D,Q,0,0,oe,Re,re):n.texImage2D(e.TEXTURE_2D,Q,ve,oe,Re,re);l.generateMipmaps=!1}else if(R){if(ee){const Q=it(j);n.texStorage2D(e.TEXTURE_2D,fe,ve,Q.width,Q.height)}ne&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Re,j)}else n.texImage2D(e.TEXTURE_2D,0,ve,oe,Re,j);f(l)&&c(X),Ee.__version=H.version,l.onUpdate&&l.onUpdate(l)}E.__version=l.version}function $(E,l,I){if(l.image.length!==6)return;const X=We(E,l),Z=l.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+I);const H=i.get(Z);if(Z.version!==H.__version||X===!0){n.activeTexture(e.TEXTURE0+I);const Ee=rt.getPrimaries(rt.workingColorSpace),te=l.colorSpace===Ht?null:rt.getPrimaries(l.colorSpace),_e=l.colorSpace===Ht||Ee===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const ge=l.isCompressedTexture||l.image[0].isCompressedTexture,j=l.image[0]&&l.image[0].isDataTexture,oe=[];for(let K=0;K<6;K++)!ge&&!j?oe[K]=T(l.image[K],!0,a.maxCubemapSize):oe[K]=j?l.image[K].image:l.image[K],oe[K]=ct(l,oe[K]);const Re=oe[0],ve=r.convert(l.format,l.colorSpace),re=r.convert(l.type),ye=w(l.internalFormat,ve,re,l.colorSpace),R=l.isVideoTexture!==!0,ee=H.__version===void 0||X===!0,ne=Z.dataReady;let fe=L(l,Re);Oe(e.TEXTURE_CUBE_MAP,l);let Q;if(ge){R&&ee&&n.texStorage2D(e.TEXTURE_CUBE_MAP,fe,ye,Re.width,Re.height);for(let K=0;K<6;K++){Q=oe[K].mipmaps;for(let de=0;de<Q.length;de++){const Ue=Q[de];l.format!==wt?ve!==null?R?ne&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,Ue.width,Ue.height,ve,Ue.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,ye,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?ne&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,Ue.width,Ue.height,ve,re,Ue.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,ye,Ue.width,Ue.height,0,ve,re,Ue.data)}}}else{if(Q=l.mipmaps,R&&ee){Q.length>0&&fe++;const K=it(oe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,fe,ye,K.width,K.height)}for(let K=0;K<6;K++)if(j){R?ne&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,oe[K].width,oe[K].height,ve,re,oe[K].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ye,oe[K].width,oe[K].height,0,ve,re,oe[K].data);for(let de=0;de<Q.length;de++){const qe=Q[de].image[K].image;R?ne&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,qe.width,qe.height,ve,re,qe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,ye,qe.width,qe.height,0,ve,re,qe.data)}}else{R?ne&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ve,re,oe[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ye,ve,re,oe[K]);for(let de=0;de<Q.length;de++){const Ue=Q[de];R?ne&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,ve,re,Ue.image[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,ye,ve,re,Ue.image[K])}}}f(l)&&c(e.TEXTURE_CUBE_MAP),H.__version=Z.version,l.onUpdate&&l.onUpdate(l)}E.__version=l.version}function ce(E,l,I,X,Z,H){const Ee=r.convert(I.format,I.colorSpace),te=r.convert(I.type),_e=w(I.internalFormat,Ee,te,I.colorSpace),ge=i.get(l),j=i.get(I);if(j.__renderTarget=l,!ge.__hasExternalTextures){const oe=Math.max(1,l.width>>H),Re=Math.max(1,l.height>>H);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?n.texImage3D(Z,H,_e,oe,Re,l.depth,0,Ee,te,null):n.texImage2D(Z,H,_e,oe,Re,0,Ee,te,null)}n.bindFramebuffer(e.FRAMEBUFFER,E),he(l)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,Z,j.__webglTexture,0,je(l)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,Z,j.__webglTexture,H),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(E,l,I){if(e.bindRenderbuffer(e.RENDERBUFFER,E),l.depthBuffer){const X=l.depthTexture,Z=X&&X.isDepthTexture?X.type:null,H=M(l.stencilBuffer,Z),Ee=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=je(l);he(l)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te,H,l.width,l.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,te,H,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,H,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,E)}else{const X=l.textures;for(let Z=0;Z<X.length;Z++){const H=X[Z],Ee=r.convert(H.format,H.colorSpace),te=r.convert(H.type),_e=w(H.internalFormat,Ee,te,H.colorSpace),ge=je(l);I&&he(l)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,_e,l.width,l.height):he(l)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge,_e,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,_e,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(E,l){if(l&&l.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(l.depthTexture);X.__renderTarget=l,(!X.__webglTexture||l.depthTexture.image.width!==l.width||l.depthTexture.image.height!==l.height)&&(l.depthTexture.image.width=l.width,l.depthTexture.image.height=l.height,l.depthTexture.needsUpdate=!0),V(l.depthTexture,0);const Z=X.__webglTexture,H=je(l);if(l.depthTexture.format===gi)he(l)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0);else if(l.depthTexture.format===bn)he(l)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ne(E){const l=i.get(E),I=E.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==E.depthTexture){const X=E.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),X){const Z=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),l.__depthDisposeCallback=Z}l.__boundDepthTexture=X}if(E.depthTexture&&!l.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");const X=E.texture.mipmaps;X&&X.length>0?me(l.__webglFramebuffer[0],E):me(l.__webglFramebuffer,E)}else if(I){l.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[X]),l.__webglDepthbuffer[X]===void 0)l.__webglDepthbuffer[X]=e.createRenderbuffer(),be(l.__webglDepthbuffer[X],E,!1);else{const Z=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=l.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,H)}}else{const X=E.texture.mipmaps;if(X&&X.length>0?n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),be(l.__webglDepthbuffer,E,!1);else{const Z=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,H)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function at(E,l,I){const X=i.get(E);l!==void 0&&ce(X.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Ne(E)}function x(E){const l=E.texture,I=i.get(E),X=i.get(l);E.addEventListener("dispose",y);const Z=E.textures,H=E.isWebGLCubeRenderTarget===!0,Ee=Z.length>1;if(Ee||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=l.version,o.memory.textures++),H){I.__webglFramebuffer=[];for(let te=0;te<6;te++)if(l.mipmaps&&l.mipmaps.length>0){I.__webglFramebuffer[te]=[];for(let _e=0;_e<l.mipmaps.length;_e++)I.__webglFramebuffer[te][_e]=e.createFramebuffer()}else I.__webglFramebuffer[te]=e.createFramebuffer()}else{if(l.mipmaps&&l.mipmaps.length>0){I.__webglFramebuffer=[];for(let te=0;te<l.mipmaps.length;te++)I.__webglFramebuffer[te]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let te=0,_e=Z.length;te<_e;te++){const ge=i.get(Z[te]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),o.memory.textures++)}if(E.samples>0&&he(E)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let te=0;te<Z.length;te++){const _e=Z[te];I.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[te]);const ge=r.convert(_e.format,_e.colorSpace),j=r.convert(_e.type),oe=w(_e.internalFormat,ge,j,_e.colorSpace,E.isXRRenderTarget===!0),Re=je(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,oe,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,I.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),be(I.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(H){n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),Oe(e.TEXTURE_CUBE_MAP,l);for(let te=0;te<6;te++)if(l.mipmaps&&l.mipmaps.length>0)for(let _e=0;_e<l.mipmaps.length;_e++)ce(I.__webglFramebuffer[te][_e],E,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e);else ce(I.__webglFramebuffer[te],E,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);f(l)&&c(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ee){for(let te=0,_e=Z.length;te<_e;te++){const ge=Z[te],j=i.get(ge);let oe=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(oe,j.__webglTexture),Oe(oe,ge),ce(I.__webglFramebuffer,E,ge,e.COLOR_ATTACHMENT0+te,oe,0),f(ge)&&c(oe)}n.unbindTexture()}else{let te=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(te,X.__webglTexture),Oe(te,l),l.mipmaps&&l.mipmaps.length>0)for(let _e=0;_e<l.mipmaps.length;_e++)ce(I.__webglFramebuffer[_e],E,l,e.COLOR_ATTACHMENT0,te,_e);else ce(I.__webglFramebuffer,E,l,e.COLOR_ATTACHMENT0,te,0);f(l)&&c(te),n.unbindTexture()}E.depthBuffer&&Ne(E)}function Xe(E){const l=E.textures;for(let I=0,X=l.length;I<X;I++){const Z=l[I];if(f(Z)){const H=C(E),Ee=i.get(Z).__webglTexture;n.bindTexture(H,Ee),c(H),n.unbindTexture()}}}const Le=[],Ce=[];function pe(E){if(E.samples>0){if(he(E)===!1){const l=E.textures,I=E.width,X=E.height;let Z=e.COLOR_BUFFER_BIT;const H=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(E),te=l.length>1;if(te)for(let ge=0;ge<l.length;ge++)n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const _e=E.texture.mipmaps;_e&&_e.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ge=0;ge<l.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const j=i.get(l[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,I,X,0,0,I,X,Z,e.NEAREST),p===!0&&(Le.length=0,Ce.length=0,Le.push(e.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Le.push(H),Ce.push(H),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<l.length;ge++){n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const j=i.get(l[ge]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,j,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&p){const l=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function je(E){return Math.min(a.maxSamples,E.samples)}function he(E){const l=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function De(E){const l=o.render.frame;m.get(E)!==l&&(m.set(E,l),E.update())}function ct(E,l){const I=E.colorSpace,X=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||I!==Dn&&I!==Ht&&(rt.getTransfer(I)===Ze?(X!==wt||Z!==Yt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),l}function it(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=at,this.setupRenderTarget=x,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=he}function Fu(e,t){function n(i,a=Ht){let r;const o=rt.getTransfer(a);if(i===Yt)return e.UNSIGNED_BYTE;if(i===aa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===oa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Eo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===So)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mo)return e.BYTE;if(i===To)return e.SHORT;if(i===wn)return e.UNSIGNED_SHORT;if(i===la)return e.INT;if(i===mn)return e.UNSIGNED_INT;if(i===kt)return e.FLOAT;if(i===yn)return e.HALF_FLOAT;if(i===xo)return e.ALPHA;if(i===Ao)return e.RGB;if(i===wt)return e.RGBA;if(i===gi)return e.DEPTH_COMPONENT;if(i===bn)return e.DEPTH_STENCIL;if(i===Ro)return e.RED;if(i===fa)return e.RED_INTEGER;if(i===bo)return e.RG;if(i===ua)return e.RG_INTEGER;if(i===da)return e.RGBA_INTEGER;if(i===Hn||i===Vn||i===zn||i===kn)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Li||i===yi||i===Di||i===Ii)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Li)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yi)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Di)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ii)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ni||i===Fi||i===Oi)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ni||i===Fi)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bi||i===Gi||i===Hi||i===Vi||i===zi||i===ki||i===Wi||i===Xi||i===Yi||i===Ki||i===qi||i===$i||i===Zi||i===Qi)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ki)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ki)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$i)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qi)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ji||i===ji||i===er)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ji)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ji)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===er)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tr||i===nr||i===ir||i===rr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const Ou=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Gu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new sa(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Kt({vertexShader:Ou,fragmentShader:Bu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Dt(new ca(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hu extends Va{constructor(t,n){super();const i=this;let a=null,r=1,o=null,s="local-floor",p=1,h=null,m=null,d=null,S=null,g=null,A=null;const T=typeof XRWebGLBinding<"u",f=new Gu,c={},C=n.getContextAttributes();let w=null,M=null;const L=[],b=[],y=new mt;let N=null;const _=new Tn;_.viewport=new ht;const v=new Tn;v.viewport=new ht;const P=[_,v],O=new za;let Y=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=L[W];return $===void 0&&($=new Gn,L[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=L[W];return $===void 0&&($=new Gn,L[W]=$),$.getGripSpace()},this.getHand=function(W){let $=L[W];return $===void 0&&($=new Gn,L[W]=$),$.getHandSpace()};function V(W){const $=b.indexOf(W.inputSource);if($===-1)return;const ce=L[$];ce!==void 0&&(ce.update(W.inputSource,W.frame,h||o),ce.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){a.removeEventListener("select",V),a.removeEventListener("selectstart",V),a.removeEventListener("selectend",V),a.removeEventListener("squeeze",V),a.removeEventListener("squeezestart",V),a.removeEventListener("squeezeend",V),a.removeEventListener("end",z),a.removeEventListener("inputsourceschange",q);for(let W=0;W<L.length;W++){const $=b[W];$!==null&&(b[W]=null,L[W].disconnect($))}Y=null,k=null,f.reset();for(const W in c)delete c[W];t.setRenderTarget(w),g=null,S=null,d=null,a=null,M=null,Pe.stop(),i.isPresenting=!1,t.setPixelRatio(N),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return S!==null?S:g},this.getBinding=function(){return d===null&&T&&(d=new XRWebGLBinding(a,n)),d},this.getFrame=function(){return A},this.getSession=function(){return a},this.setSession=async function(W){if(a=W,a!==null){if(w=t.getRenderTarget(),a.addEventListener("select",V),a.addEventListener("selectstart",V),a.addEventListener("selectend",V),a.addEventListener("squeeze",V),a.addEventListener("squeezestart",V),a.addEventListener("squeezeend",V),a.addEventListener("end",z),a.addEventListener("inputsourceschange",q),C.xrCompatible!==!0&&await n.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(y),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,be=null,me=null;C.depth&&(me=C.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ce=C.stencil?bn:gi,be=C.stencil?hn:mn);const Ne={colorFormat:n.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),S=d.createProjectionLayer(Ne),a.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),M=new en(S.textureWidth,S.textureHeight,{format:wt,type:Yt,depthTexture:new Jr(S.textureWidth,S.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const ce={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(a,n,ce),a.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new en(g.framebufferWidth,g.framebufferHeight,{format:wt,type:Yt,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(p),h=null,o=await a.requestReferenceSpace(s),Pe.setContext(a),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q(W){for(let $=0;$<W.removed.length;$++){const ce=W.removed[$],be=b.indexOf(ce);be>=0&&(b[be]=null,L[be].disconnect(ce))}for(let $=0;$<W.added.length;$++){const ce=W.added[$];let be=b.indexOf(ce);if(be===-1){for(let Ne=0;Ne<L.length;Ne++)if(Ne>=b.length){b.push(ce),be=Ne;break}else if(b[Ne]===null){b[Ne]=ce,be=Ne;break}if(be===-1)break}const me=L[be];me&&me.connect(ce)}}const G=new Ge,se=new Ge;function Se(W,$,ce){G.setFromMatrixPosition($.matrixWorld),se.setFromMatrixPosition(ce.matrixWorld);const be=G.distanceTo(se),me=$.projectionMatrix.elements,Ne=ce.projectionMatrix.elements,at=me[14]/(me[10]-1),x=me[14]/(me[10]+1),Xe=(me[9]+1)/me[5],Le=(me[9]-1)/me[5],Ce=(me[8]-1)/me[0],pe=(Ne[8]+1)/Ne[0],je=at*Ce,he=at*pe,De=be/(-Ce+pe),ct=De*-Ce;if($.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ct),W.translateZ(De),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),me[10]===-1)W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const it=at+De,E=x+De,l=je-ct,I=he+(be-ct),X=Xe*x/E*it,Z=Le*x/E*it;W.projectionMatrix.makePerspective(l,I,X,Z,it,E),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Te(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(a===null)return;let $=W.near,ce=W.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(ce=f.depthFar)),O.near=v.near=_.near=$,O.far=v.far=_.far=ce,(Y!==O.near||k!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,k=O.far),O.layers.mask=W.layers.mask|6,_.layers.mask=O.layers.mask&3,v.layers.mask=O.layers.mask&5;const be=W.parent,me=O.cameras;Te(O,be);for(let Ne=0;Ne<me.length;Ne++)Te(me[Ne],be);me.length===2?Se(O,_,v):O.projectionMatrix.copy(_.projectionMatrix),Oe(W,O,be)};function Oe(W,$,ce){ce===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(ce.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ka*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(S===null&&g===null))return p},this.setFoveation=function(W){p=W,S!==null&&(S.fixedFoveation=W),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(W){return c[W]};let We=null;function He(W,$){if(m=$.getViewerPose(h||o),A=$,m!==null){const ce=m.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let be=!1;ce.length!==O.cameras.length&&(O.cameras.length=0,be=!0);for(let x=0;x<ce.length;x++){const Xe=ce[x];let Le=null;if(g!==null)Le=g.getViewport(Xe);else{const pe=d.getViewSubImage(S,Xe);Le=pe.viewport,x===0&&(t.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(M))}let Ce=P[x];Ce===void 0&&(Ce=new Tn,Ce.layers.enable(x),Ce.viewport=new ht,P[x]=Ce),Ce.matrix.fromArray(Xe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Xe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Le.x,Le.y,Le.width,Le.height),x===0&&(O.matrix.copy(Ce.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),be===!0&&O.cameras.push(Ce)}const me=a.enabledFeatures;if(me&&me.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&T){d=i.getBinding();const x=d.getDepthInformation(ce[0]);x&&x.isValid&&x.texture&&f.init(x,a.renderState)}if(me&&me.includes("camera-access")&&T){t.state.unbindTexture(),d=i.getBinding();for(let x=0;x<ce.length;x++){const Xe=ce[x].camera;if(Xe){let Le=c[Xe];Le||(Le=new sa,c[Xe]=Le);const Ce=d.getCameraImage(Xe);Le.sourceTexture=Ce}}}}for(let ce=0;ce<L.length;ce++){const be=b[ce],me=L[ce];be!==null&&me!==void 0&&me.update(be,$,h||o)}We&&We(W,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),A=null}const Pe=new ga;Pe.setAnimationLoop(He),this.setAnimationLoop=function(W){We=W},this.dispose=function(){}}}const Bt=new ma,Vu=new Xt;function zu(e,t){function n(f,c){f.matrixAutoUpdate===!0&&f.updateMatrix(),c.value.copy(f.matrix)}function i(f,c){c.color.getRGB(f.fogColor.value,ha(e)),c.isFog?(f.fogNear.value=c.near,f.fogFar.value=c.far):c.isFogExp2&&(f.fogDensity.value=c.density)}function a(f,c,C,w,M){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(f,c):c.isMeshToonMaterial?(r(f,c),d(f,c)):c.isMeshPhongMaterial?(r(f,c),m(f,c)):c.isMeshStandardMaterial?(r(f,c),S(f,c),c.isMeshPhysicalMaterial&&g(f,c,M)):c.isMeshMatcapMaterial?(r(f,c),A(f,c)):c.isMeshDepthMaterial?r(f,c):c.isMeshDistanceMaterial?(r(f,c),T(f,c)):c.isMeshNormalMaterial?r(f,c):c.isLineBasicMaterial?(o(f,c),c.isLineDashedMaterial&&s(f,c)):c.isPointsMaterial?p(f,c,C,w):c.isSpriteMaterial?h(f,c):c.isShadowMaterial?(f.color.value.copy(c.color),f.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(f,c){f.opacity.value=c.opacity,c.color&&f.diffuse.value.copy(c.color),c.emissive&&f.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(f.map.value=c.map,n(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,n(c.alphaMap,f.alphaMapTransform)),c.bumpMap&&(f.bumpMap.value=c.bumpMap,n(c.bumpMap,f.bumpMapTransform),f.bumpScale.value=c.bumpScale,c.side===At&&(f.bumpScale.value*=-1)),c.normalMap&&(f.normalMap.value=c.normalMap,n(c.normalMap,f.normalMapTransform),f.normalScale.value.copy(c.normalScale),c.side===At&&f.normalScale.value.negate()),c.displacementMap&&(f.displacementMap.value=c.displacementMap,n(c.displacementMap,f.displacementMapTransform),f.displacementScale.value=c.displacementScale,f.displacementBias.value=c.displacementBias),c.emissiveMap&&(f.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,f.emissiveMapTransform)),c.specularMap&&(f.specularMap.value=c.specularMap,n(c.specularMap,f.specularMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest);const C=t.get(c),w=C.envMap,M=C.envMapRotation;w&&(f.envMap.value=w,Bt.copy(M),Bt.x*=-1,Bt.y*=-1,Bt.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bt.y*=-1,Bt.z*=-1),f.envMapRotation.value.setFromMatrix4(Vu.makeRotationFromEuler(Bt)),f.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=c.reflectivity,f.ior.value=c.ior,f.refractionRatio.value=c.refractionRatio),c.lightMap&&(f.lightMap.value=c.lightMap,f.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,f.lightMapTransform)),c.aoMap&&(f.aoMap.value=c.aoMap,f.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,f.aoMapTransform))}function o(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,c.map&&(f.map.value=c.map,n(c.map,f.mapTransform))}function s(f,c){f.dashSize.value=c.dashSize,f.totalSize.value=c.dashSize+c.gapSize,f.scale.value=c.scale}function p(f,c,C,w){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.size.value=c.size*C,f.scale.value=w*.5,c.map&&(f.map.value=c.map,n(c.map,f.uvTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,n(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function h(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.rotation.value=c.rotation,c.map&&(f.map.value=c.map,n(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,n(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function m(f,c){f.specular.value.copy(c.specular),f.shininess.value=Math.max(c.shininess,1e-4)}function d(f,c){c.gradientMap&&(f.gradientMap.value=c.gradientMap)}function S(f,c){f.metalness.value=c.metalness,c.metalnessMap&&(f.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,f.metalnessMapTransform)),f.roughness.value=c.roughness,c.roughnessMap&&(f.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,f.roughnessMapTransform)),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)}function g(f,c,C){f.ior.value=c.ior,c.sheen>0&&(f.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),f.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(f.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,f.sheenColorMapTransform)),c.sheenRoughnessMap&&(f.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,f.sheenRoughnessMapTransform))),c.clearcoat>0&&(f.clearcoat.value=c.clearcoat,f.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(f.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,f.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(f.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===At&&f.clearcoatNormalScale.value.negate())),c.dispersion>0&&(f.dispersion.value=c.dispersion),c.iridescence>0&&(f.iridescence.value=c.iridescence,f.iridescenceIOR.value=c.iridescenceIOR,f.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(f.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,f.iridescenceMapTransform)),c.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),c.transmission>0&&(f.transmission.value=c.transmission,f.transmissionSamplerMap.value=C.texture,f.transmissionSamplerSize.value.set(C.width,C.height),c.transmissionMap&&(f.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,f.transmissionMapTransform)),f.thickness.value=c.thickness,c.thicknessMap&&(f.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=c.attenuationDistance,f.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(f.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(f.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=c.specularIntensity,f.specularColor.value.copy(c.specularColor),c.specularColorMap&&(f.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,f.specularColorMapTransform)),c.specularIntensityMap&&(f.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,f.specularIntensityMapTransform))}function A(f,c){c.matcap&&(f.matcap.value=c.matcap)}function T(f,c){const C=t.get(c).light;f.referencePosition.value.setFromMatrixPosition(C.matrixWorld),f.nearDistance.value=C.shadow.camera.near,f.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ku(e,t,n,i){let a={},r={},o=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function p(C,w){const M=w.program;i.uniformBlockBinding(C,M)}function h(C,w){let M=a[C.id];M===void 0&&(A(C),M=m(C),a[C.id]=M,C.addEventListener("dispose",f));const L=w.program;i.updateUBOMapping(C,L);const b=t.render.frame;r[C.id]!==b&&(S(C),r[C.id]=b)}function m(C){const w=d();C.__bindingPointIndex=w;const M=e.createBuffer(),L=C.__size,b=C.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,L,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,M),M}function d(){for(let C=0;C<s;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(C){const w=a[C.id],M=C.uniforms,L=C.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let b=0,y=M.length;b<y;b++){const N=Array.isArray(M[b])?M[b]:[M[b]];for(let _=0,v=N.length;_<v;_++){const P=N[_];if(g(P,b,_,L)===!0){const O=P.__offset,Y=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let V=0;V<Y.length;V++){const z=Y[V],q=T(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,O+k,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(C,w,M,L){const b=C.value,y=w+"_"+M;if(L[y]===void 0)return typeof b=="number"||typeof b=="boolean"?L[y]=b:L[y]=b.clone(),!0;{const N=L[y];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return L[y]=b,!0}else if(N.equals(b)===!1)return N.copy(b),!0}return!1}function A(C){const w=C.uniforms;let M=0;const L=16;for(let y=0,N=w.length;y<N;y++){const _=Array.isArray(w[y])?w[y]:[w[y]];for(let v=0,P=_.length;v<P;v++){const O=_[v],Y=Array.isArray(O.value)?O.value:[O.value];for(let k=0,V=Y.length;k<V;k++){const z=Y[k],q=T(z),G=M%L,se=G%q.boundary,Se=G+se;M+=se,Se!==0&&L-Se<q.storage&&(M+=L-Se),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=q.storage}}}const b=M%L;return b>0&&(M+=L-b),C.__size=M,C.__cache={},this}function T(C){const w={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(w.boundary=4,w.storage=4):C.isVector2?(w.boundary=8,w.storage=8):C.isVector3||C.isColor?(w.boundary=16,w.storage=12):C.isVector4?(w.boundary=16,w.storage=16):C.isMatrix3?(w.boundary=48,w.storage=48):C.isMatrix4?(w.boundary=64,w.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),w}function f(C){const w=C.target;w.removeEventListener("dispose",f);const M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),e.deleteBuffer(a[w.id]),delete a[w.id],delete r[w.id]}function c(){for(const C in a)e.deleteBuffer(a[C]);o=[],a={},r={}}return{bind:p,update:h,dispose:c}}class Pd{constructor(t={}){const{canvas:n=Ga(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:S=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const A=new Uint32Array(4),T=new Int32Array(4);let f=null,c=null;const C=[],w=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=It,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let L=!1;this._outputColorSpace=$r;let b=0,y=0,N=null,_=-1,v=null;const P=new ht,O=new ht;let Y=null;const k=new Qe(0);let V=0,z=n.width,q=n.height,G=1,se=null,Se=null;const Te=new ht(0,0,z,q),Oe=new ht(0,0,z,q);let We=!1;const He=new Zr;let Pe=!1,W=!1;const $=new Xt,ce=new Ge,be=new ht,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function at(){return N===null?G:1}let x=i;function Xe(u,U){return n.getContext(u,U)}try{const u={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:p,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qr}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",fe,!1),n.addEventListener("webglcontextcreationerror",Q,!1),x===null){const U="webgl2";if(x=Xe(U,u),x===null)throw Xe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw console.error("THREE.WebGLRenderer: "+u.message),u}let Le,Ce,pe,je,he,De,ct,it,E,l,I,X,Z,H,Ee,te,_e,ge,j,oe,Re,ve,re,ye;function R(){Le=new jl(x),Le.init(),ve=new Fu(x,Le),Ce=new Yl(x,Le,t,ve),pe=new Iu(x,Le),Ce.reversedDepthBuffer&&S&&pe.buffers.depth.setReversed(!0),je=new nf(x),he=new Mu,De=new Nu(x,Le,pe,he,Ce,ve,je),ct=new ql(M),it=new Jl(M),E=new cs(x),re=new Wl(x,E),l=new ef(x,E,je,re),I=new af(x,l,E,je),j=new rf(x,Ce,De),te=new Kl(he),X=new Su(M,ct,it,Le,Ce,re,te),Z=new zu(M,he),H=new xu,Ee=new Pu(Le),ge=new kl(M,ct,it,pe,I,g,p),_e=new yu(M,I,Ce),ye=new ku(x,je,Ce,pe),oe=new Xl(x,Le,je),Re=new tf(x,Le,je),je.programs=X.programs,M.capabilities=Ce,M.extensions=Le,M.properties=he,M.renderLists=H,M.shadowMap=_e,M.state=pe,M.info=je}R();const ee=new Hu(M,x);this.xr=ee,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){const u=Le.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=Le.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(u){u!==void 0&&(G=u,this.setSize(z,q,!1))},this.getSize=function(u){return u.set(z,q)},this.setSize=function(u,U,F=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=u,q=U,n.width=Math.floor(u*G),n.height=Math.floor(U*G),F===!0&&(n.style.width=u+"px",n.style.height=U+"px"),this.setViewport(0,0,u,U)},this.getDrawingBufferSize=function(u){return u.set(z*G,q*G).floor()},this.setDrawingBufferSize=function(u,U,F){z=u,q=U,G=F,n.width=Math.floor(u*F),n.height=Math.floor(U*F),this.setViewport(0,0,u,U)},this.getCurrentViewport=function(u){return u.copy(P)},this.getViewport=function(u){return u.copy(Te)},this.setViewport=function(u,U,F,B){u.isVector4?Te.set(u.x,u.y,u.z,u.w):Te.set(u,U,F,B),pe.viewport(P.copy(Te).multiplyScalar(G).round())},this.getScissor=function(u){return u.copy(Oe)},this.setScissor=function(u,U,F,B){u.isVector4?Oe.set(u.x,u.y,u.z,u.w):Oe.set(u,U,F,B),pe.scissor(O.copy(Oe).multiplyScalar(G).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(u){pe.setScissorTest(We=u)},this.setOpaqueSort=function(u){se=u},this.setTransparentSort=function(u){Se=u},this.getClearColor=function(u){return u.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(u=!0,U=!0,F=!0){let B=0;if(u){let D=!1;if(N!==null){const J=N.texture.format;D=J===da||J===ua||J===fa}if(D){const J=N.texture.type,ae=J===Yt||J===mn||J===wn||J===hn||J===aa||J===oa,ue=ge.getClearColor(),le=ge.getClearAlpha(),Ae=ue.r,we=ue.g,Me=ue.b;ae?(A[0]=Ae,A[1]=we,A[2]=Me,A[3]=le,x.clearBufferuiv(x.COLOR,0,A)):(T[0]=Ae,T[1]=we,T[2]=Me,T[3]=le,x.clearBufferiv(x.COLOR,0,T))}else B|=x.COLOR_BUFFER_BIT}U&&(B|=x.DEPTH_BUFFER_BIT),F&&(B|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",fe,!1),n.removeEventListener("webglcontextcreationerror",Q,!1),ge.dispose(),H.dispose(),Ee.dispose(),he.dispose(),ct.dispose(),it.dispose(),I.dispose(),re.dispose(),ye.dispose(),X.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Rt),ee.removeEventListener("sessionend",Ai),Nt.stop()};function ne(u){u.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const u=je.autoReset,U=_e.enabled,F=_e.autoUpdate,B=_e.needsUpdate,D=_e.type;R(),je.autoReset=u,_e.enabled=U,_e.autoUpdate=F,_e.needsUpdate=B,_e.type=D}function Q(u){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function K(u){const U=u.target;U.removeEventListener("dispose",K),de(U)}function de(u){Ue(u),he.remove(u)}function Ue(u){const U=he.get(u).programs;U!==void 0&&(U.forEach(function(F){X.releaseProgram(F)}),u.isShaderMaterial&&X.releaseShaderCache(u))}this.renderBufferDirect=function(u,U,F,B,D,J){U===null&&(U=me);const ae=D.isMesh&&D.matrixWorld.determinant()<0,ue=Da(u,U,F,B,D);pe.setMaterial(B,ae);let le=F.index,Ae=1;if(B.wireframe===!0){if(le=l.getWireframeAttribute(F),le===void 0)return;Ae=2}const we=F.drawRange,Me=F.attributes.position;let Be=we.start*Ae,Ye=(we.start+we.count)*Ae;J!==null&&(Be=Math.max(Be,J.start*Ae),Ye=Math.min(Ye,(J.start+J.count)*Ae)),le!==null?(Be=Math.max(Be,0),Ye=Math.min(Ye,le.count)):Me!=null&&(Be=Math.max(Be,0),Ye=Math.min(Ye,Me.count));const nt=Ye-Be;if(nt<0||nt===1/0)return;re.setup(D,B,ue,F,le);let $e,Ke=oe;if(le!==null&&($e=E.get(le),Ke=Re,Ke.setIndex($e)),D.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*at()),Ke.setMode(x.LINES)):Ke.setMode(x.TRIANGLES);else if(D.isLine){let xe=B.linewidth;xe===void 0&&(xe=1),pe.setLineWidth(xe*at()),D.isLineSegments?Ke.setMode(x.LINES):D.isLineLoop?Ke.setMode(x.LINE_LOOP):Ke.setMode(x.LINE_STRIP)}else D.isPoints?Ke.setMode(x.POINTS):D.isSprite&&Ke.setMode(x.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ei("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))Ke.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const xe=D._multiDrawStarts,et=D._multiDrawCounts,Ve=D._multiDrawCount,_t=le?E.get(le).bytesPerElement:1,$t=he.get(B).currentProgram.getUniforms();for(let gt=0;gt<Ve;gt++)$t.setValue(x,"_gl_DrawID",gt),Ke.render(xe[gt]/_t,et[gt])}else if(D.isInstancedMesh)Ke.renderInstances(Be,nt,D.count);else if(F.isInstancedBufferGeometry){const xe=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,et=Math.min(F.instanceCount,xe);Ke.renderInstances(Be,nt,et)}else Ke.render(Be,nt)};function qe(u,U,F){u.transparent===!0&&u.side===Ct&&u.forceSinglePass===!1?(u.side=At,u.needsUpdate=!0,vn(u,U,F),u.side=pn,u.needsUpdate=!0,vn(u,U,F),u.side=Ct):vn(u,U,F)}this.compile=function(u,U,F=null){F===null&&(F=u),c=Ee.get(F),c.init(U),w.push(c),F.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),u!==F&&u.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),c.setupLights();const B=new Set;return u.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const J=D.material;if(J)if(Array.isArray(J))for(let ae=0;ae<J.length;ae++){const ue=J[ae];qe(ue,F,D),B.add(ue)}else qe(J,F,D),B.add(J)}),c=w.pop(),B},this.compileAsync=function(u,U,F=null){const B=this.compile(u,U,F);return new Promise(D=>{function J(){if(B.forEach(function(ae){he.get(ae).currentProgram.isReady()&&B.delete(ae)}),B.size===0){D(u);return}setTimeout(J,10)}Le.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let ke=null;function Pt(u){ke&&ke(u)}function Rt(){Nt.stop()}function Ai(){Nt.start()}const Nt=new ga;Nt.setAnimationLoop(Pt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(u){ke=u,ee.setAnimationLoop(u),u===null?Nt.stop():Nt.start()},ee.addEventListener("sessionstart",Rt),ee.addEventListener("sessionend",Ai),this.render=function(u,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(U),U=ee.getCamera()),u.isScene===!0&&u.onBeforeRender(M,u,U,N),c=Ee.get(u,w.length),c.init(U),w.push(c),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),He.setFromProjectionMatrix($,Ui,U.reversedDepth),W=this.localClippingEnabled,Pe=te.init(this.clippingPlanes,W),f=H.get(u,C.length),f.init(),C.push(f),ee.enabled===!0&&ee.isPresenting===!0){const J=M.xr.getDepthSensingMesh();J!==null&&On(J,U,-1/0,M.sortObjects)}On(u,U,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(se,Se),Ne=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ne&&ge.addToRenderList(f,u),this.info.render.frame++,Pe===!0&&te.beginShadows();const F=c.state.shadowsArray;_e.render(F,u,U),Pe===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=f.opaque,D=f.transmissive;if(c.setupLights(),U.isArrayCamera){const J=U.cameras;if(D.length>0)for(let ae=0,ue=J.length;ae<ue;ae++){const le=J[ae];bi(B,D,u,le)}Ne&&ge.render(u);for(let ae=0,ue=J.length;ae<ue;ae++){const le=J[ae];Ri(f,u,le,le.viewport)}}else D.length>0&&bi(B,D,u,U),Ne&&ge.render(u),Ri(f,u,U);N!==null&&y===0&&(De.updateMultisampleRenderTarget(N),De.updateRenderTargetMipmap(N)),u.isScene===!0&&u.onAfterRender(M,u,U),re.resetDefaultState(),_=-1,v=null,w.pop(),w.length>0?(c=w[w.length-1],Pe===!0&&te.setGlobalState(M.clippingPlanes,c.state.camera)):c=null,C.pop(),C.length>0?f=C[C.length-1]:f=null};function On(u,U,F,B){if(u.visible===!1)return;if(u.layers.test(U.layers)){if(u.isGroup)F=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(U);else if(u.isLight)c.pushLight(u),u.castShadow&&c.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||He.intersectsSprite(u)){B&&be.setFromMatrixPosition(u.matrixWorld).applyMatrix4($);const ae=I.update(u),ue=u.material;ue.visible&&f.push(u,ae,ue,F,be.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||He.intersectsObject(u))){const ae=I.update(u),ue=u.material;if(B&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),be.copy(u.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),be.copy(ae.boundingSphere.center)),be.applyMatrix4(u.matrixWorld).applyMatrix4($)),Array.isArray(ue)){const le=ae.groups;for(let Ae=0,we=le.length;Ae<we;Ae++){const Me=le[Ae],Be=ue[Me.materialIndex];Be&&Be.visible&&f.push(u,ae,Be,F,be.z,Me)}}else ue.visible&&f.push(u,ae,ue,F,be.z,null)}}const J=u.children;for(let ae=0,ue=J.length;ae<ue;ae++)On(J[ae],U,F,B)}function Ri(u,U,F,B){const D=u.opaque,J=u.transmissive,ae=u.transparent;c.setupLightsView(F),Pe===!0&&te.setGlobalState(M.clippingPlanes,F),B&&pe.viewport(P.copy(B)),D.length>0&&gn(D,U,F),J.length>0&&gn(J,U,F),ae.length>0&&gn(ae,U,F),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function bi(u,U,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[B.id]===void 0&&(c.state.transmissionRenderTarget[B.id]=new en(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?yn:Yt,minFilter:Qt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const J=c.state.transmissionRenderTarget[B.id],ae=B.viewport||P;J.setSize(ae.z*M.transmissionResolutionScale,ae.w*M.transmissionResolutionScale);const ue=M.getRenderTarget(),le=M.getActiveCubeFace(),Ae=M.getActiveMipmapLevel();M.setRenderTarget(J),M.getClearColor(k),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),Ne&&ge.render(F);const we=M.toneMapping;M.toneMapping=It;const Me=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),c.setupLightsView(B),Pe===!0&&te.setGlobalState(M.clippingPlanes,B),gn(u,F,B),De.updateMultisampleRenderTarget(J),De.updateRenderTargetMipmap(J),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ye=0,nt=U.length;Ye<nt;Ye++){const $e=U[Ye],Ke=$e.object,xe=$e.geometry,et=$e.material,Ve=$e.group;if(et.side===Ct&&Ke.layers.test(B.layers)){const _t=et.side;et.side=At,et.needsUpdate=!0,Ci(Ke,F,B,xe,et,Ve),et.side=_t,et.needsUpdate=!0,Be=!0}}Be===!0&&(De.updateMultisampleRenderTarget(J),De.updateRenderTargetMipmap(J))}M.setRenderTarget(ue,le,Ae),M.setClearColor(k,V),Me!==void 0&&(B.viewport=Me),M.toneMapping=we}function gn(u,U,F){const B=U.isScene===!0?U.overrideMaterial:null;for(let D=0,J=u.length;D<J;D++){const ae=u[D],ue=ae.object,le=ae.geometry,Ae=ae.group;let we=ae.material;we.allowOverride===!0&&B!==null&&(we=B),ue.layers.test(F.layers)&&Ci(ue,U,F,le,we,Ae)}}function Ci(u,U,F,B,D,J){u.onBeforeRender(M,U,F,B,D,J),u.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),D.onBeforeRender(M,U,F,B,u,J),D.transparent===!0&&D.side===Ct&&D.forceSinglePass===!1?(D.side=At,D.needsUpdate=!0,M.renderBufferDirect(F,U,B,D,u,J),D.side=pn,D.needsUpdate=!0,M.renderBufferDirect(F,U,B,D,u,J),D.side=Ct):M.renderBufferDirect(F,U,B,D,u,J),u.onAfterRender(M,U,F,B,D,J)}function vn(u,U,F){U.isScene!==!0&&(U=me);const B=he.get(u),D=c.state.lights,J=c.state.shadowsArray,ae=D.state.version,ue=X.getParameters(u,D.state,J,U,F),le=X.getProgramCacheKey(ue);let Ae=B.programs;B.environment=u.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(u.isMeshStandardMaterial?it:ct).get(u.envMap||B.environment),B.envMapRotation=B.environment!==null&&u.envMap===null?U.environmentRotation:u.envMapRotation,Ae===void 0&&(u.addEventListener("dispose",K),Ae=new Map,B.programs=Ae);let we=Ae.get(le);if(we!==void 0){if(B.currentProgram===we&&B.lightsStateVersion===ae)return Pi(u,ue),we}else ue.uniforms=X.getUniforms(u),u.onBeforeCompile(ue,M),we=X.acquireProgram(ue,le),Ae.set(le,we),B.uniforms=ue.uniforms;const Me=B.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Me.clippingPlanes=te.uniform),Pi(u,ue),B.needsLights=Na(u),B.lightsStateVersion=ae,B.needsLights&&(Me.ambientLightColor.value=D.state.ambient,Me.lightProbe.value=D.state.probe,Me.directionalLights.value=D.state.directional,Me.directionalLightShadows.value=D.state.directionalShadow,Me.spotLights.value=D.state.spot,Me.spotLightShadows.value=D.state.spotShadow,Me.rectAreaLights.value=D.state.rectArea,Me.ltc_1.value=D.state.rectAreaLTC1,Me.ltc_2.value=D.state.rectAreaLTC2,Me.pointLights.value=D.state.point,Me.pointLightShadows.value=D.state.pointShadow,Me.hemisphereLights.value=D.state.hemi,Me.directionalShadowMap.value=D.state.directionalShadowMap,Me.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Me.spotShadowMap.value=D.state.spotShadowMap,Me.spotLightMatrix.value=D.state.spotLightMatrix,Me.spotLightMap.value=D.state.spotLightMap,Me.pointShadowMap.value=D.state.pointShadowMap,Me.pointShadowMatrix.value=D.state.pointShadowMatrix),B.currentProgram=we,B.uniformsList=null,we}function wi(u){if(u.uniformsList===null){const U=u.currentProgram.getUniforms();u.uniformsList=Rn.seqWithValue(U.seq,u.uniforms)}return u.uniformsList}function Pi(u,U){const F=he.get(u);F.outputColorSpace=U.outputColorSpace,F.batching=U.batching,F.batchingColor=U.batchingColor,F.instancing=U.instancing,F.instancingColor=U.instancingColor,F.instancingMorph=U.instancingMorph,F.skinning=U.skinning,F.morphTargets=U.morphTargets,F.morphNormals=U.morphNormals,F.morphColors=U.morphColors,F.morphTargetsCount=U.morphTargetsCount,F.numClippingPlanes=U.numClippingPlanes,F.numIntersection=U.numClipIntersection,F.vertexAlphas=U.vertexAlphas,F.vertexTangents=U.vertexTangents,F.toneMapping=U.toneMapping}function Da(u,U,F,B,D){U.isScene!==!0&&(U=me),De.resetTextureUnits();const J=U.fog,ae=B.isMeshStandardMaterial?U.environment:null,ue=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Dn,le=(B.isMeshStandardMaterial?it:ct).get(B.envMap||ae),Ae=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,we=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Me=!!F.morphAttributes.position,Be=!!F.morphAttributes.normal,Ye=!!F.morphAttributes.color;let nt=It;B.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(nt=M.toneMapping);const $e=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ke=$e!==void 0?$e.length:0,xe=he.get(B),et=c.state.lights;if(Pe===!0&&(W===!0||u!==v)){const ut=u===v&&B.id===_;te.setState(B,u,ut)}let Ve=!1;B.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==et.state.version||xe.outputColorSpace!==ue||D.isBatchedMesh&&xe.batching===!1||!D.isBatchedMesh&&xe.batching===!0||D.isBatchedMesh&&xe.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&xe.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&xe.instancing===!1||!D.isInstancedMesh&&xe.instancing===!0||D.isSkinnedMesh&&xe.skinning===!1||!D.isSkinnedMesh&&xe.skinning===!0||D.isInstancedMesh&&xe.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&xe.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&xe.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&xe.instancingMorph===!1&&D.morphTexture!==null||xe.envMap!==le||B.fog===!0&&xe.fog!==J||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==te.numPlanes||xe.numIntersection!==te.numIntersection)||xe.vertexAlphas!==Ae||xe.vertexTangents!==we||xe.morphTargets!==Me||xe.morphNormals!==Be||xe.morphColors!==Ye||xe.toneMapping!==nt||xe.morphTargetsCount!==Ke)&&(Ve=!0):(Ve=!0,xe.__version=B.version);let _t=xe.currentProgram;Ve===!0&&(_t=vn(B,U,D));let $t=!1,gt=!1,rn=!1;const tt=_t.getUniforms(),Mt=xe.uniforms;if(pe.useProgram(_t.program)&&($t=!0,gt=!0,rn=!0),B.id!==_&&(_=B.id,gt=!0),$t||v!==u){pe.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),tt.setValue(x,"projectionMatrix",u.projectionMatrix),tt.setValue(x,"viewMatrix",u.matrixWorldInverse);const dt=tt.map.cameraPosition;dt!==void 0&&dt.setValue(x,ce.setFromMatrixPosition(u.matrixWorld)),Ce.logarithmicDepthBuffer&&tt.setValue(x,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&tt.setValue(x,"isOrthographic",u.isOrthographicCamera===!0),v!==u&&(v=u,gt=!0,rn=!0)}if(D.isSkinnedMesh){tt.setOptional(x,D,"bindMatrix"),tt.setOptional(x,D,"bindMatrixInverse");const ut=D.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),tt.setValue(x,"boneTexture",ut.boneTexture,De))}D.isBatchedMesh&&(tt.setOptional(x,D,"batchingTexture"),tt.setValue(x,"batchingTexture",D._matricesTexture,De),tt.setOptional(x,D,"batchingIdTexture"),tt.setValue(x,"batchingIdTexture",D._indirectTexture,De),tt.setOptional(x,D,"batchingColorTexture"),D._colorsTexture!==null&&tt.setValue(x,"batchingColorTexture",D._colorsTexture,De));const Tt=F.morphAttributes;if((Tt.position!==void 0||Tt.normal!==void 0||Tt.color!==void 0)&&j.update(D,F,_t),(gt||xe.receiveShadow!==D.receiveShadow)&&(xe.receiveShadow=D.receiveShadow,tt.setValue(x,"receiveShadow",D.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Mt.envMap.value=le,Mt.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(Mt.envMapIntensity.value=U.environmentIntensity),gt&&(tt.setValue(x,"toneMappingExposure",M.toneMappingExposure),xe.needsLights&&Ia(Mt,rn),J&&B.fog===!0&&Z.refreshFogUniforms(Mt,J),Z.refreshMaterialUniforms(Mt,B,G,q,c.state.transmissionRenderTarget[u.id]),Rn.upload(x,wi(xe),Mt,De)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Rn.upload(x,wi(xe),Mt,De),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&tt.setValue(x,"center",D.center),tt.setValue(x,"modelViewMatrix",D.modelViewMatrix),tt.setValue(x,"normalMatrix",D.normalMatrix),tt.setValue(x,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const ut=B.uniformsGroups;for(let dt=0,Bn=ut.length;dt<Bn;dt++){const Ft=ut[dt];ye.update(Ft,_t),ye.bind(Ft,_t)}}return _t}function Ia(u,U){u.ambientLightColor.needsUpdate=U,u.lightProbe.needsUpdate=U,u.directionalLights.needsUpdate=U,u.directionalLightShadows.needsUpdate=U,u.pointLights.needsUpdate=U,u.pointLightShadows.needsUpdate=U,u.spotLights.needsUpdate=U,u.spotLightShadows.needsUpdate=U,u.rectAreaLights.needsUpdate=U,u.hemisphereLights.needsUpdate=U}function Na(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(u,U,F){const B=he.get(u);B.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),he.get(u.texture).__webglTexture=U,he.get(u.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:F,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,U){const F=he.get(u);F.__webglFramebuffer=U,F.__useDefaultFramebuffer=U===void 0};const Fa=x.createFramebuffer();this.setRenderTarget=function(u,U=0,F=0){N=u,b=U,y=F;let B=!0,D=null,J=!1,ae=!1;if(u){const le=he.get(u);if(le.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(x.FRAMEBUFFER,null),B=!1;else if(le.__webglFramebuffer===void 0)De.setupRenderTarget(u);else if(le.__hasExternalTextures)De.rebindTextures(u,he.get(u.texture).__webglTexture,he.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const Me=u.depthTexture;if(le.__boundDepthTexture!==Me){if(Me!==null&&he.has(Me)&&(u.width!==Me.image.width||u.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(u)}}const Ae=u.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ae=!0);const we=he.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(we[U])?D=we[U][F]:D=we[U],J=!0):u.samples>0&&De.useMultisampledRTT(u)===!1?D=he.get(u).__webglMultisampledFramebuffer:Array.isArray(we)?D=we[F]:D=we,P.copy(u.viewport),O.copy(u.scissor),Y=u.scissorTest}else P.copy(Te).multiplyScalar(G).floor(),O.copy(Oe).multiplyScalar(G).floor(),Y=We;if(F!==0&&(D=Fa),pe.bindFramebuffer(x.FRAMEBUFFER,D)&&B&&pe.drawBuffers(u,D),pe.viewport(P),pe.scissor(O),pe.setScissorTest(Y),J){const le=he.get(u.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+U,le.__webglTexture,F)}else if(ae){const le=U;for(let Ae=0;Ae<u.textures.length;Ae++){const we=he.get(u.textures[Ae]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+Ae,we.__webglTexture,F,le)}}else if(u!==null&&F!==0){const le=he.get(u.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,le.__webglTexture,F)}_=-1},this.readRenderTargetPixels=function(u,U,F,B,D,J,ae,ue=0){if(!(u&&u.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=he.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&ae!==void 0&&(le=le[ae]),le){pe.bindFramebuffer(x.FRAMEBUFFER,le);try{const Ae=u.textures[ue],we=Ae.format,Me=Ae.type;if(!Ce.textureFormatReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=u.width-B&&F>=0&&F<=u.height-D&&(u.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+ue),x.readPixels(U,F,B,D,ve.convert(we),ve.convert(Me),J))}finally{const Ae=N!==null?he.get(N).__webglFramebuffer:null;pe.bindFramebuffer(x.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(u,U,F,B,D,J,ae,ue=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=he.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&ae!==void 0&&(le=le[ae]),le)if(U>=0&&U<=u.width-B&&F>=0&&F<=u.height-D){pe.bindFramebuffer(x.FRAMEBUFFER,le);const Ae=u.textures[ue],we=Ae.format,Me=Ae.type;if(!Ce.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,Be),x.bufferData(x.PIXEL_PACK_BUFFER,J.byteLength,x.STREAM_READ),u.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+ue),x.readPixels(U,F,B,D,ve.convert(we),ve.convert(Me),0);const Ye=N!==null?he.get(N).__webglFramebuffer:null;pe.bindFramebuffer(x.FRAMEBUFFER,Ye);const nt=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await Ha(x,nt,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,Be),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,J),x.deleteBuffer(Be),x.deleteSync(nt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,U=null,F=0){const B=Math.pow(2,-F),D=Math.floor(u.image.width*B),J=Math.floor(u.image.height*B),ae=U!==null?U.x:0,ue=U!==null?U.y:0;De.setTexture2D(u,0),x.copyTexSubImage2D(x.TEXTURE_2D,F,0,0,ae,ue,D,J),pe.unbindTexture()};const Oa=x.createFramebuffer(),Ba=x.createFramebuffer();this.copyTextureToTexture=function(u,U,F=null,B=null,D=0,J=null){J===null&&(D!==0?(ei("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=D,D=0):J=0);let ae,ue,le,Ae,we,Me,Be,Ye,nt;const $e=u.isCompressedTexture?u.mipmaps[J]:u.image;if(F!==null)ae=F.max.x-F.min.x,ue=F.max.y-F.min.y,le=F.isBox3?F.max.z-F.min.z:1,Ae=F.min.x,we=F.min.y,Me=F.isBox3?F.min.z:0;else{const Tt=Math.pow(2,-D);ae=Math.floor($e.width*Tt),ue=Math.floor($e.height*Tt),u.isDataArrayTexture?le=$e.depth:u.isData3DTexture?le=Math.floor($e.depth*Tt):le=1,Ae=0,we=0,Me=0}B!==null?(Be=B.x,Ye=B.y,nt=B.z):(Be=0,Ye=0,nt=0);const Ke=ve.convert(U.format),xe=ve.convert(U.type);let et;U.isData3DTexture?(De.setTexture3D(U,0),et=x.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(De.setTexture2DArray(U,0),et=x.TEXTURE_2D_ARRAY):(De.setTexture2D(U,0),et=x.TEXTURE_2D),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,U.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,U.unpackAlignment);const Ve=x.getParameter(x.UNPACK_ROW_LENGTH),_t=x.getParameter(x.UNPACK_IMAGE_HEIGHT),$t=x.getParameter(x.UNPACK_SKIP_PIXELS),gt=x.getParameter(x.UNPACK_SKIP_ROWS),rn=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,$e.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,$e.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Ae),x.pixelStorei(x.UNPACK_SKIP_ROWS,we),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Me);const tt=u.isDataArrayTexture||u.isData3DTexture,Mt=U.isDataArrayTexture||U.isData3DTexture;if(u.isDepthTexture){const Tt=he.get(u),ut=he.get(U),dt=he.get(Tt.__renderTarget),Bn=he.get(ut.__renderTarget);pe.bindFramebuffer(x.READ_FRAMEBUFFER,dt.__webglFramebuffer),pe.bindFramebuffer(x.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let Ft=0;Ft<le;Ft++)tt&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,he.get(u).__webglTexture,D,Me+Ft),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,he.get(U).__webglTexture,J,nt+Ft)),x.blitFramebuffer(Ae,we,ae,ue,Be,Ye,ae,ue,x.DEPTH_BUFFER_BIT,x.NEAREST);pe.bindFramebuffer(x.READ_FRAMEBUFFER,null),pe.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(D!==0||u.isRenderTargetTexture||he.has(u)){const Tt=he.get(u),ut=he.get(U);pe.bindFramebuffer(x.READ_FRAMEBUFFER,Oa),pe.bindFramebuffer(x.DRAW_FRAMEBUFFER,Ba);for(let dt=0;dt<le;dt++)tt?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Tt.__webglTexture,D,Me+dt):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Tt.__webglTexture,D),Mt?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,ut.__webglTexture,J,nt+dt):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,ut.__webglTexture,J),D!==0?x.blitFramebuffer(Ae,we,ae,ue,Be,Ye,ae,ue,x.COLOR_BUFFER_BIT,x.NEAREST):Mt?x.copyTexSubImage3D(et,J,Be,Ye,nt+dt,Ae,we,ae,ue):x.copyTexSubImage2D(et,J,Be,Ye,Ae,we,ae,ue);pe.bindFramebuffer(x.READ_FRAMEBUFFER,null),pe.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else Mt?u.isDataTexture||u.isData3DTexture?x.texSubImage3D(et,J,Be,Ye,nt,ae,ue,le,Ke,xe,$e.data):U.isCompressedArrayTexture?x.compressedTexSubImage3D(et,J,Be,Ye,nt,ae,ue,le,Ke,$e.data):x.texSubImage3D(et,J,Be,Ye,nt,ae,ue,le,Ke,xe,$e):u.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,J,Be,Ye,ae,ue,Ke,xe,$e.data):u.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,J,Be,Ye,$e.width,$e.height,Ke,$e.data):x.texSubImage2D(x.TEXTURE_2D,J,Be,Ye,ae,ue,Ke,xe,$e);x.pixelStorei(x.UNPACK_ROW_LENGTH,Ve),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,_t),x.pixelStorei(x.UNPACK_SKIP_PIXELS,$t),x.pixelStorei(x.UNPACK_SKIP_ROWS,gt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,rn),J===0&&U.generateMipmaps&&x.generateMipmap(et),pe.unbindTexture()},this.initRenderTarget=function(u){he.get(u).__webglFramebuffer===void 0&&De.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?De.setTextureCube(u,0):u.isData3DTexture?De.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?De.setTexture2DArray(u,0):De.setTexture2D(u,0),pe.unbindTexture()},this.resetState=function(){b=0,y=0,N=null,pe.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(t),n.unpackColorSpace=rt._getUnpackColorSpace()}}function Ud(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),r={},o={},s=e[0].morphTargetsRelative,p=new vi;let h=0;for(let m=0;m<e.length;++m){const d=e[m];let S=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),S++}if(S!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(s!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!a.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g])}if(t){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;p.addGroup(h,g,m),h+=g}}if(n){let m=0;const d=[];for(let S=0;S<e.length;++S){const g=e[S].index;for(let A=0;A<g.count;++A)d.push(g.getX(A)+m);m+=e[S].attributes.position.count}p.setIndex(d)}for(const m in r){const d=Or(r[m]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;p.setAttribute(m,d)}for(const m in o){const d=o[m][0].length;if(d===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[m]=[];for(let S=0;S<d;++S){const g=[];for(let T=0;T<o[m].length;++T)g.push(o[m][T][S]);const A=Or(g);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;p.morphAttributes[m].push(A)}}return p}function Or(e){let t,n,i,a=-1,r=0;for(let h=0;h<e.length;++h){const m=e[h];if(t===void 0&&(t=m.array.constructor),t!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=m.itemSize),n!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=m.normalized),i!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=m.gpuType),a!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=m.count*n}const o=new t(r),s=new vt(o,n,i);let p=0;for(let h=0;h<e.length;++h){const m=e[h];if(m.isInterleavedBufferAttribute){const d=p/n;for(let S=0,g=m.count;S<g;S++)for(let A=0;A<n;A++){const T=m.getComponent(S,A);s.setComponent(S+d,A,T)}}else o.set(m.array,p);p+=m.count*n}return a!==void 0&&(s.gpuType=a),s}const on=new Ge;function xt(e,t,n,i,a,r){const o=2*Math.PI*a/4,s=Math.max(r-2*a,0),p=Math.PI/4;on.copy(t),on[i]=0,on.normalize();const h=.5*o/(o+s),m=1-on.angleTo(e)/p;return Math.sign(on[n])===1?m*h:s/(o+s)+h+h*(1-m)}class Ta extends Ei{constructor(t=1,n=1,i=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(t/2,n/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:a,radius:r},o===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const p=new Ge,h=new Ge,m=new Ge(t,n,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,S=this.attributes.normal.array,g=this.attributes.uv.array,A=d.length/6,T=new Ge,f=.5/o;for(let c=0,C=0;c<d.length;c+=3,C+=2)switch(p.fromArray(d,c),h.copy(p),h.x-=Math.sign(h.x)*f,h.y-=Math.sign(h.y)*f,h.z-=Math.sign(h.z)*f,h.normalize(),d[c+0]=m.x*Math.sign(p.x)+h.x*r,d[c+1]=m.y*Math.sign(p.y)+h.y*r,d[c+2]=m.z*Math.sign(p.z)+h.z*r,S[c+0]=h.x,S[c+1]=h.y,S[c+2]=h.z,Math.floor(c/A)){case 0:T.set(1,0,0),g[C+0]=xt(T,h,"z","y",r,i),g[C+1]=1-xt(T,h,"y","z",r,n);break;case 1:T.set(-1,0,0),g[C+0]=1-xt(T,h,"z","y",r,i),g[C+1]=1-xt(T,h,"y","z",r,n);break;case 2:T.set(0,1,0),g[C+0]=1-xt(T,h,"x","z",r,t),g[C+1]=xt(T,h,"z","x",r,i);break;case 3:T.set(0,-1,0),g[C+0]=1-xt(T,h,"x","z",r,t),g[C+1]=1-xt(T,h,"z","x",r,i);break;case 4:T.set(0,0,1),g[C+0]=1-xt(T,h,"x","y",r,t),g[C+1]=1-xt(T,h,"y","x",r,n);break;case 5:T.set(0,0,-1),g[C+0]=xt(T,h,"x","y",r,t),g[C+1]=1-xt(T,h,"y","x",r,n);break}}static fromJSON(t){return new Ta(t.width,t.height,t.depth,t.segments,t.radius)}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var ft=Uint8Array,Et=Uint16Array,Mi=Int32Array,Ti=new ft([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),xi=new ft([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Br=new ft([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),xa=function(e,t){for(var n=new Et(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var a=new Mi(n[30]),i=1;i<30;++i)for(var r=n[i];r<n[i+1];++r)a[r]=r-n[i]<<5|i;return{b:n,r:a}},Aa=xa(Ti,2),Wu=Aa.b,di=Aa.r;Wu[28]=258,di[258]=28;var Xu=xa(xi,0),Gr=Xu.r,pi=new Et(32768);for(var Je=0;Je<32768;++Je){var yt=(Je&43690)>>1|(Je&21845)<<1;yt=(yt&52428)>>2|(yt&13107)<<2,yt=(yt&61680)>>4|(yt&3855)<<4,pi[Je]=((yt&65280)>>8|(yt&255)<<8)>>1}var dn=(function(e,t,n){for(var i=e.length,a=0,r=new Et(t);a<i;++a)e[a]&&++r[e[a]-1];var o=new Et(t);for(a=1;a<t;++a)o[a]=o[a-1]+r[a-1]<<1;var s;if(n){s=new Et(1<<t);var p=15-t;for(a=0;a<i;++a)if(e[a])for(var h=a<<4|e[a],m=t-e[a],d=o[e[a]-1]++<<m,S=d|(1<<m)-1;d<=S;++d)s[pi[d]>>p]=h}else for(s=new Et(i),a=0;a<i;++a)e[a]&&(s[a]=pi[o[e[a]-1]++]>>15-e[a]);return s}),qt=new ft(288);for(var Je=0;Je<144;++Je)qt[Je]=8;for(var Je=144;Je<256;++Je)qt[Je]=9;for(var Je=256;Je<280;++Je)qt[Je]=7;for(var Je=280;Je<288;++Je)qt[Je]=8;var Un=new ft(32);for(var Je=0;Je<32;++Je)Un[Je]=5;var Yu=dn(qt,9,0),Ku=dn(Un,5,0),Ra=function(e){return(e+7)/8|0},ba=function(e,t,n){return(n==null||n>e.length)&&(n=e.length),new ft(e.subarray(t,n))},qu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Fn=function(e,t,n){var i=new Error(t||qu[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,Fn),!n)throw i;return i},Ut=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8},sn=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8,e[i+2]|=n>>16},Qn=function(e,t){for(var n=[],i=0;i<e.length;++i)e[i]&&n.push({s:i,f:e[i]});var a=n.length,r=n.slice();if(!a)return{t:wa,l:0};if(a==1){var o=new ft(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(L,b){return L.f-b.f}),n.push({s:-1,f:25001});var s=n[0],p=n[1],h=0,m=1,d=2;for(n[0]={s:-1,f:s.f+p.f,l:s,r:p};m!=a-1;)s=n[n[h].f<n[d].f?h++:d++],p=n[h!=m&&n[h].f<n[d].f?h++:d++],n[m++]={s:-1,f:s.f+p.f,l:s,r:p};for(var S=r[0].s,i=1;i<a;++i)r[i].s>S&&(S=r[i].s);var g=new Et(S+1),A=hi(n[m-1],g,0);if(A>t){var i=0,T=0,f=A-t,c=1<<f;for(r.sort(function(b,y){return g[y.s]-g[b.s]||b.f-y.f});i<a;++i){var C=r[i].s;if(g[C]>t)T+=c-(1<<A-g[C]),g[C]=t;else break}for(T>>=f;T>0;){var w=r[i].s;g[w]<t?T-=1<<t-g[w]++-1:++i}for(;i>=0&&T;--i){var M=r[i].s;g[M]==t&&(--g[M],++T)}A=t}return{t:new ft(g),l:A}},hi=function(e,t,n){return e.s==-1?Math.max(hi(e.l,t,n+1),hi(e.r,t,n+1)):t[e.s]=n},Hr=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Et(++t),i=0,a=e[0],r=1,o=function(p){n[i++]=p},s=1;s<=t;++s)if(e[s]==a&&s!=t)++r;else{if(!a&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(a),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(a);r=1,a=e[s]}return{c:n.subarray(0,i),n:t}},cn=function(e,t){for(var n=0,i=0;i<t.length;++i)n+=e[i]*t[i];return n},Ca=function(e,t,n){var i=n.length,a=Ra(t+2);e[a]=i&255,e[a+1]=i>>8,e[a+2]=e[a]^255,e[a+3]=e[a+1]^255;for(var r=0;r<i;++r)e[a+r+4]=n[r];return(a+4+i)*8},Vr=function(e,t,n,i,a,r,o,s,p,h,m){Ut(t,m++,n),++a[256];for(var d=Qn(a,15),S=d.t,g=d.l,A=Qn(r,15),T=A.t,f=A.l,c=Hr(S),C=c.c,w=c.n,M=Hr(T),L=M.c,b=M.n,y=new Et(19),N=0;N<C.length;++N)++y[C[N]&31];for(var N=0;N<L.length;++N)++y[L[N]&31];for(var _=Qn(y,7),v=_.t,P=_.l,O=19;O>4&&!v[Br[O-1]];--O);var Y=h+5<<3,k=cn(a,qt)+cn(r,Un)+o,V=cn(a,S)+cn(r,T)+o+14+3*O+cn(y,v)+2*y[16]+3*y[17]+7*y[18];if(p>=0&&Y<=k&&Y<=V)return Ca(t,m,e.subarray(p,p+h));var z,q,G,se;if(Ut(t,m,1+(V<k)),m+=2,V<k){z=dn(S,g,0),q=S,G=dn(T,f,0),se=T;var Se=dn(v,P,0);Ut(t,m,w-257),Ut(t,m+5,b-1),Ut(t,m+10,O-4),m+=14;for(var N=0;N<O;++N)Ut(t,m+3*N,v[Br[N]]);m+=3*O;for(var Te=[C,L],Oe=0;Oe<2;++Oe)for(var We=Te[Oe],N=0;N<We.length;++N){var He=We[N]&31;Ut(t,m,Se[He]),m+=v[He],He>15&&(Ut(t,m,We[N]>>5&127),m+=We[N]>>12)}}else z=Yu,q=qt,G=Ku,se=Un;for(var N=0;N<s;++N){var Pe=i[N];if(Pe>255){var He=Pe>>18&31;sn(t,m,z[He+257]),m+=q[He+257],He>7&&(Ut(t,m,Pe>>23&31),m+=Ti[He]);var W=Pe&31;sn(t,m,G[W]),m+=se[W],W>3&&(sn(t,m,Pe>>5&8191),m+=xi[W])}else sn(t,m,z[Pe]),m+=q[Pe]}return sn(t,m,z[256]),m+q[256]},$u=new Mi([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),wa=new ft(0),Zu=function(e,t,n,i,a,r){var o=r.z||e.length,s=new ft(i+o+5*(1+Math.ceil(o/7e3))+a),p=s.subarray(i,s.length-a),h=r.l,m=(r.r||0)&7;if(t){m&&(p[0]=r.r>>3);for(var d=$u[t-1],S=d>>13,g=d&8191,A=(1<<n)-1,T=r.p||new Et(32768),f=r.h||new Et(A+1),c=Math.ceil(n/3),C=2*c,w=function(Xe){return(e[Xe]^e[Xe+1]<<c^e[Xe+2]<<C)&A},M=new Mi(25e3),L=new Et(288),b=new Et(32),y=0,N=0,_=r.i||0,v=0,P=r.w||0,O=0;_+2<o;++_){var Y=w(_),k=_&32767,V=f[Y];if(T[k]=V,f[Y]=k,P<=_){var z=o-_;if((y>7e3||v>24576)&&(z>423||!h)){m=Vr(e,p,0,M,L,b,N,v,O,_-O,m),v=y=N=0,O=_;for(var q=0;q<286;++q)L[q]=0;for(var q=0;q<30;++q)b[q]=0}var G=2,se=0,Se=g,Te=k-V&32767;if(z>2&&Y==w(_-Te))for(var Oe=Math.min(S,z)-1,We=Math.min(32767,_),He=Math.min(258,z);Te<=We&&--Se&&k!=V;){if(e[_+G]==e[_+G-Te]){for(var Pe=0;Pe<He&&e[_+Pe]==e[_+Pe-Te];++Pe);if(Pe>G){if(G=Pe,se=Te,Pe>Oe)break;for(var W=Math.min(Te,Pe-2),$=0,q=0;q<W;++q){var ce=_-Te+q&32767,be=T[ce],me=ce-be&32767;me>$&&($=me,V=ce)}}}k=V,V=T[k],Te+=k-V&32767}if(se){M[v++]=268435456|di[G]<<18|Gr[se];var Ne=di[G]&31,at=Gr[se]&31;N+=Ti[Ne]+xi[at],++L[257+Ne],++b[at],P=_+G,++y}else M[v++]=e[_],++L[e[_]]}}for(_=Math.max(_,P);_<o;++_)M[v++]=e[_],++L[e[_]];m=Vr(e,p,h,M,L,b,N,v,O,_-O,m),h||(r.r=m&7|p[m/8|0]<<3,m-=7,r.h=f,r.p=T,r.i=_,r.w=P)}else{for(var _=r.w||0;_<o+h;_+=65535){var x=_+65535;x>=o&&(p[m/8|0]=h,x=o),m=Ca(p,m+1,e.subarray(_,x))}r.i=o}return ba(s,0,i+Ra(m)+a)},Qu=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,i=9;--i;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),Ju=function(){var e=-1;return{p:function(t){for(var n=e,i=0;i<t.length;++i)n=Qu[n&255^t[i]]^n>>>8;e=n},d:function(){return~e}}},ju=function(e,t,n,i,a){if(!a&&(a={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),o=new ft(r.length+e.length);o.set(r),o.set(e,r.length),e=o,a.w=r.length}return Zu(e,t.level==null?6:t.level,t.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,i,a)},Pa=function(e,t){var n={};for(var i in e)n[i]=e[i];for(var i in t)n[i]=t[i];return n},lt=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function Ua(e,t){return ju(e,t||{},0,0)}var La=function(e,t,n,i){for(var a in e){var r=e[a],o=t+a,s=i;Array.isArray(r)&&(s=Pa(i,r[1]),r=r[0]),r instanceof ft?n[o]=[r,s]:(n[o+="/"]=[new ft(0),s],La(r,o,n,i))}},zr=typeof TextEncoder<"u"&&new TextEncoder,ed=typeof TextDecoder<"u"&&new TextDecoder,td=0;try{ed.decode(wa,{stream:!0}),td=1}catch{}function mi(e,t){var n;if(zr)return zr.encode(e);for(var i=e.length,a=new ft(e.length+(e.length>>1)),r=0,o=function(h){a[r++]=h},n=0;n<i;++n){if(r+5>a.length){var s=new ft(r+8+(i-n<<1));s.set(a),a=s}var p=e.charCodeAt(n);p<128||t?o(p):p<2048?(o(192|p>>6),o(128|p&63)):p>55295&&p<57344?(p=65536+(p&1047552)|e.charCodeAt(++n)&1023,o(240|p>>18),o(128|p>>12&63),o(128|p>>6&63),o(128|p&63)):(o(224|p>>12),o(128|p>>6&63),o(128|p&63))}return ba(a,0,r)}var _i=function(e){var t=0;if(e)for(var n in e){var i=e[n].length;i>65535&&Fn(9),t+=i+4}return t},kr=function(e,t,n,i,a,r,o,s){var p=i.length,h=n.extra,m=s&&s.length,d=_i(h);lt(e,t,o!=null?33639248:67324752),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(r<0&&8),e[t++]=a&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var S=new Date(n.mtime==null?Date.now():n.mtime),g=S.getFullYear()-1980;if((g<0||g>119)&&Fn(10),lt(e,t,g<<25|S.getMonth()+1<<21|S.getDate()<<16|S.getHours()<<11|S.getMinutes()<<5|S.getSeconds()>>1),t+=4,r!=-1&&(lt(e,t,n.crc),lt(e,t+4,r<0?-r-2:r),lt(e,t+8,n.size)),lt(e,t+12,p),lt(e,t+14,d),t+=16,o!=null&&(lt(e,t,m),lt(e,t+6,n.attrs),lt(e,t+10,o),t+=14),e.set(i,t),t+=p,d)for(var A in h){var T=h[A],f=T.length;lt(e,t,+A),lt(e,t+2,f),e.set(T,t+4),t+=4+f}return m&&(e.set(s,t),t+=m),t},nd=function(e,t,n,i,a){lt(e,t,101010256),lt(e,t+8,n),lt(e,t+10,n),lt(e,t+12,i),lt(e,t+16,a)};function id(e,t){t||(t={});var n={},i=[];La(e,"",n,t);var a=0,r=0;for(var o in n){var s=n[o],p=s[0],h=s[1],m=h.level==0?0:8,d=mi(o),S=d.length,g=h.comment,A=g&&mi(g),T=A&&A.length,f=_i(h.extra);S>65535&&Fn(11);var c=m?Ua(p,h):p,C=c.length,w=Ju();w.p(p),i.push(Pa(h,{size:p.length,crc:w.d(),c,f:d,m:A,u:S!=o.length||A&&g.length!=T,o:a,compression:m})),a+=30+S+f+C,r+=76+2*(S+f)+(T||0)+C}for(var M=new ft(r+22),L=a,b=r-a,y=0;y<i.length;++y){var d=i[y];kr(M,d.o,d,d.f,d.u,d.c.length);var N=30+d.f.length+_i(d.extra);M.set(d.c,d.o+N),kr(M,a,d,d.f,d.u,d.c.length,d.o,d.m),a+=16+N+(d.m?d.m.length:0)}return nd(M,a,i.length,b,L),M}const Ld=Object.freeze(Object.defineProperty({__proto__:null,deflateSync:Ua,strToU8:mi,zipSync:id},Symbol.toStringTag,{value:"Module"})),Wr={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class Ln{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(t){return new hd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Cd(t)})}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}setTextureUtils(t){return this.textureUtils=t,this}parse(t,n,i,a){const r=new pd,o=[];for(let s=0,p=this.pluginCallbacks.length;s<p;s++)o.push(this.pluginCallbacks[s](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(t,n,a).catch(i)}parseAsync(t,n){const i=this;return new Promise(function(a,r){i.parse(t,a,r,n)})}}const Fe={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Jn="KHR_mesh_quantization",St={};St[jt]=Fe.NEAREST;St[na]=Fe.NEAREST_MIPMAP_NEAREST;St[ln]=Fe.NEAREST_MIPMAP_LINEAR;St[zt]=Fe.LINEAR;St[xn]=Fe.LINEAR_MIPMAP_NEAREST;St[Qt]=Fe.LINEAR_MIPMAP_LINEAR;St[ea]=Fe.CLAMP_TO_EDGE;St[ta]=Fe.REPEAT;St[jr]=Fe.MIRRORED_REPEAT;const Xr={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},rd=new Qe,Yr=12,ad=1179937895,od=2,Kr=8,sd=1313821514,cd=5130562;function un(e,t){return e.length===t.length&&e.every(function(n,i){return n===t[i]})}function ld(e){return new TextEncoder().encode(e).buffer}function fd(e){return un(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function ud(e,t,n){const i={min:new Array(e.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(e.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let a=t;a<t+n;a++)for(let r=0;r<e.itemSize;r++){let o;e.itemSize>4?o=e.array[a*e.itemSize+r]:(r===0?o=e.getX(a):r===1?o=e.getY(a):r===2?o=e.getZ(a):r===3&&(o=e.getW(a)),e.normalized===!0&&(o=fi.normalize(o,e.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function ya(e){return Math.ceil(e/4)*4}function jn(e,t=0){const n=ya(e.byteLength);if(n!==e.byteLength){const i=new Uint8Array(n);if(i.set(new Uint8Array(e)),t!==0)for(let a=e.byteLength;a<n;a++)i[a]=t;return i.buffer}return e}function qr(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function dd(e,t){if(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){let n;return t==="image/jpeg"?n=.92:t==="image/webp"&&(n=.8),e.convertToBlob({type:t,quality:n})}else return new Promise(n=>e.toBlob(n,t))}class pd{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+Qr}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(t){this.plugins=t}setTextureUtils(t){this.textureUtils=t}async writeAsync(t,n,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(t),await Promise.all(this.pending);const a=this,r=a.buffers,o=a.json;i=a.options;const s=a.extensionsUsed,p=a.extensionsRequired,h=new Blob(r,{type:"application/octet-stream"}),m=Object.keys(s),d=Object.keys(p);if(m.length>0&&(o.extensionsUsed=m),d.length>0&&(o.extensionsRequired=d),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=h.size),i.binary===!0){const S=new FileReader;S.readAsArrayBuffer(h),S.onloadend=function(){const g=jn(S.result),A=new DataView(new ArrayBuffer(Kr));A.setUint32(0,g.byteLength,!0),A.setUint32(4,cd,!0);const T=jn(ld(JSON.stringify(o)),32),f=new DataView(new ArrayBuffer(Kr));f.setUint32(0,T.byteLength,!0),f.setUint32(4,sd,!0);const c=new ArrayBuffer(Yr),C=new DataView(c);C.setUint32(0,ad,!0),C.setUint32(4,od,!0);const w=Yr+f.byteLength+T.byteLength+A.byteLength+g.byteLength;C.setUint32(8,w,!0);const M=new Blob([c,f,T,A,g],{type:"application/octet-stream"}),L=new FileReader;L.readAsArrayBuffer(M),L.onloadend=function(){n(L.result)}}}else if(o.buffers&&o.buffers.length>0){const S=new FileReader;S.readAsDataURL(h),S.onloadend=function(){const g=S.result;o.buffers[0].uri=g,n(o)}}else n(o)}serializeUserData(t,n){if(Object.keys(t.userData).length===0)return;const i=this.options,a=this.extensionsUsed;try{const r=JSON.parse(JSON.stringify(t.userData));if(i.includeCustomExtensions&&r.gltfExtensions){n.extensions===void 0&&(n.extensions={});for(const o in r.gltfExtensions)n.extensions[o]=r.gltfExtensions[o],a[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(n.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+t.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(t,n=!1){if(this.uids.has(t)===!1){const a=new Map;a.set(!0,this.uid++),a.set(!1,this.uid++),this.uids.set(t,a)}return this.uids.get(t).get(n)}isNormalizedNormalAttribute(t){if(this.cache.attributesNormalized.has(t))return!1;const i=new Ge;for(let a=0,r=t.count;a<r;a++)if(Math.abs(i.fromBufferAttribute(t,a).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(t){const n=this.cache;if(n.attributesNormalized.has(t))return n.attributesNormalized.get(t);const i=t.clone(),a=new Ge;for(let r=0,o=i.count;r<o;r++)a.fromBufferAttribute(i,r),a.x===0&&a.y===0&&a.z===0?a.setX(1):a.normalize(),i.setXYZ(r,a.x,a.y,a.z);return n.attributesNormalized.set(t,i),i}applyTextureTransform(t,n){let i=!1;const a={};(n.offset.x!==0||n.offset.y!==0)&&(a.offset=n.offset.toArray(),i=!0),n.rotation!==0&&(a.rotation=n.rotation,i=!0),(n.repeat.x!==1||n.repeat.y!==1)&&(a.scale=n.repeat.toArray(),i=!0),i&&(t.extensions=t.extensions||{},t.extensions.KHR_texture_transform=a,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(t,n){if(t===n)return t;function i(g){return g.colorSpace===$r?function(T){return T<.04045?T*.0773993808:Math.pow(T*.9478672986+.0521327014,2.4)}:function(T){return T}}t instanceof Wn&&(t=await this.decompressTextureAsync(t)),n instanceof Wn&&(n=await this.decompressTextureAsync(n));const a=t?t.image:null,r=n?n.image:null,o=Math.max(a?a.width:0,r?r.width:0),s=Math.max(a?a.height:0,r?r.height:0),p=qr();p.width=o,p.height=s;const h=p.getContext("2d",{willReadFrequently:!0});h.fillStyle="#00ffff",h.fillRect(0,0,o,s);const m=h.getImageData(0,0,o,s);if(a){h.drawImage(a,0,0,o,s);const g=i(t),A=h.getImageData(0,0,o,s).data;for(let T=2;T<A.length;T+=4)m.data[T]=g(A[T]/256)*256}if(r){h.drawImage(r,0,0,o,s);const g=i(n),A=h.getImageData(0,0,o,s).data;for(let T=1;T<A.length;T+=4)m.data[T]=g(A[T]/256)*256}h.putImageData(m,0,0);const S=(t||n).clone();return S.source=new rs(p),S.colorSpace=Ht,S.channel=(t||n).channel,t&&n&&t.channel!==n.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),S}async decompressTextureAsync(t,n=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(t,n)}processBuffer(t){const n=this.json,i=this.buffers;return n.buffers||(n.buffers=[{byteLength:0}]),i.push(t),0}processBufferView(t,n,i,a,r){const o=this.json;o.bufferViews||(o.bufferViews=[]);let s;switch(n){case Fe.BYTE:case Fe.UNSIGNED_BYTE:s=1;break;case Fe.SHORT:case Fe.UNSIGNED_SHORT:s=2;break;default:s=4}let p=t.itemSize*s;r===Fe.ARRAY_BUFFER&&(p=Math.ceil(p/4)*4);const h=ya(a*p),m=new DataView(new ArrayBuffer(h));let d=0;for(let A=i;A<i+a;A++){for(let T=0;T<t.itemSize;T++){let f;t.itemSize>4?f=t.array[A*t.itemSize+T]:(T===0?f=t.getX(A):T===1?f=t.getY(A):T===2?f=t.getZ(A):T===3&&(f=t.getW(A)),t.normalized===!0&&(f=fi.normalize(f,t.array))),n===Fe.FLOAT?m.setFloat32(d,f,!0):n===Fe.INT?m.setInt32(d,f,!0):n===Fe.UNSIGNED_INT?m.setUint32(d,f,!0):n===Fe.SHORT?m.setInt16(d,f,!0):n===Fe.UNSIGNED_SHORT?m.setUint16(d,f,!0):n===Fe.BYTE?m.setInt8(d,f):n===Fe.UNSIGNED_BYTE&&m.setUint8(d,f),d+=s}d%p!==0&&(d+=p-d%p)}const S={buffer:this.processBuffer(m.buffer),byteOffset:this.byteOffset,byteLength:h};return r!==void 0&&(S.target=r),r===Fe.ARRAY_BUFFER&&(S.byteStride=p),this.byteOffset+=h,o.bufferViews.push(S),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(t){const n=this,i=n.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(a){const r=new FileReader;r.readAsArrayBuffer(t),r.onloadend=function(){const o=jn(r.result),s={buffer:n.processBuffer(o),byteOffset:n.byteOffset,byteLength:o.byteLength};n.byteOffset+=o.byteLength,a(i.bufferViews.push(s)-1)}})}processAccessor(t,n,i,a){const r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let s;if(t.array.constructor===Float32Array)s=Fe.FLOAT;else if(t.array.constructor===Int32Array)s=Fe.INT;else if(t.array.constructor===Uint32Array)s=Fe.UNSIGNED_INT;else if(t.array.constructor===Int16Array)s=Fe.SHORT;else if(t.array.constructor===Uint16Array)s=Fe.UNSIGNED_SHORT;else if(t.array.constructor===Int8Array)s=Fe.BYTE;else if(t.array.constructor===Uint8Array)s=Fe.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+t.array.constructor.name);if(i===void 0&&(i=0),(a===void 0||a===1/0)&&(a=t.count),a===0)return null;const p=ud(t,i,a);let h;n!==void 0&&(h=t===n.index?Fe.ELEMENT_ARRAY_BUFFER:Fe.ARRAY_BUFFER);const m=this.processBufferView(t,s,i,a,h),d={bufferView:m.id,byteOffset:m.byteOffset,componentType:s,count:a,max:p.max,min:p.min,type:o[t.itemSize]};return t.normalized===!0&&(d.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(d)-1}processImage(t,n,i,a="image/png"){if(t!==null){const r=this,o=r.cache,s=r.json,p=r.options,h=r.pending;o.images.has(t)||o.images.set(t,{});const m=o.images.get(t),d=a+":flipY/"+i.toString();if(m[d]!==void 0)return m[d];s.images||(s.images=[]);const S={mimeType:a},g=qr();g.width=Math.min(t.width,p.maxTextureSize),g.height=Math.min(t.height,p.maxTextureSize);const A=g.getContext("2d",{willReadFrequently:!0});if(i===!0&&(A.translate(0,g.height),A.scale(1,-1)),t.data!==void 0){n!==wt&&console.error("GLTFExporter: Only RGBAFormat is supported.",n),(t.width>p.maxTextureSize||t.height>p.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",t);const f=new Uint8ClampedArray(t.height*t.width*4);for(let c=0;c<f.length;c+=4)f[c+0]=t.data[c+0],f[c+1]=t.data[c+1],f[c+2]=t.data[c+2],f[c+3]=t.data[c+3];A.putImageData(new ImageData(f,t.width,t.height),0,0)}else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)A.drawImage(t,0,0,g.width,g.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");p.binary===!0?h.push(dd(g,a).then(f=>r.processBufferViewImage(f)).then(f=>{S.bufferView=f})):S.uri=as.getDataURL(g,a);const T=s.images.push(S)-1;return m[d]=T,T}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(t){const n=this.json;n.samplers||(n.samplers=[]);const i={magFilter:St[t.magFilter],minFilter:St[t.minFilter],wrapS:St[t.wrapS],wrapT:St[t.wrapT]};return n.samplers.push(i)-1}async processTextureAsync(t){const i=this.options,a=this.cache,r=this.json;if(a.textures.has(t))return a.textures.get(t);r.textures||(r.textures=[]),t instanceof Wn&&(t=await this.decompressTextureAsync(t,i.maxTextureSize));let o=t.userData.mimeType;o==="image/webp"&&(o="image/png");const s={sampler:this.processSampler(t),source:this.processImage(t.image,t.format,t.flipY,o)};t.name&&(s.name=t.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(t,s)});const p=r.textures.push(s)-1;return a.textures.set(t,p),p}async processMaterialAsync(t){const n=this.cache,i=this.json;if(n.materials.has(t))return n.materials.get(t);if(t.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);const a={pbrMetallicRoughness:{}};t.isMeshStandardMaterial!==!0&&t.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const r=t.color.toArray().concat([t.opacity]);if(un(r,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=r),t.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=t.metalness,a.pbrMetallicRoughness.roughnessFactor=t.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),t.metalnessMap||t.roughnessMap){const s=await this.buildMetalRoughTextureAsync(t.metalnessMap,t.roughnessMap),p={index:await this.processTextureAsync(s),texCoord:s.channel};this.applyTextureTransform(p,s),a.pbrMetallicRoughness.metallicRoughnessTexture=p}if(t.map){const s={index:await this.processTextureAsync(t.map),texCoord:t.map.channel};this.applyTextureTransform(s,t.map),a.pbrMetallicRoughness.baseColorTexture=s}if(t.emissive){const s=t.emissive;if(Math.max(s.r,s.g,s.b)>0&&(a.emissiveFactor=t.emissive.toArray()),t.emissiveMap){const h={index:await this.processTextureAsync(t.emissiveMap),texCoord:t.emissiveMap.channel};this.applyTextureTransform(h,t.emissiveMap),a.emissiveTexture=h}}if(t.normalMap){const s={index:await this.processTextureAsync(t.normalMap),texCoord:t.normalMap.channel};t.normalScale&&t.normalScale.x!==1&&(s.scale=t.normalScale.x),this.applyTextureTransform(s,t.normalMap),a.normalTexture=s}if(t.aoMap){const s={index:await this.processTextureAsync(t.aoMap),texCoord:t.aoMap.channel};t.aoMapIntensity!==1&&(s.strength=t.aoMapIntensity),this.applyTextureTransform(s,t.aoMap),a.occlusionTexture=s}t.transparent?a.alphaMode="BLEND":t.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=t.alphaTest),t.side===Ct&&(a.doubleSided=!0),t.name!==""&&(a.name=t.name),this.serializeUserData(t,a),await this._invokeAllAsync(async function(s){s.writeMaterialAsync&&await s.writeMaterialAsync(t,a)});const o=i.materials.push(a)-1;return n.materials.set(t,o),o}async processMeshAsync(t){const n=this.cache,i=this.json,a=[t.geometry.uuid];if(Array.isArray(t.material))for(let M=0,L=t.material.length;M<L;M++)a.push(t.material[M].uuid);else a.push(t.material.uuid);const r=a.join(":");if(n.meshes.has(r))return n.meshes.get(r);const o=t.geometry;let s;t.isLineSegments?s=Fe.LINES:t.isLineLoop?s=Fe.LINE_LOOP:t.isLine?s=Fe.LINE_STRIP:t.isPoints?s=Fe.POINTS:s=t.material.wireframe?Fe.LINES:Fe.TRIANGLES;const p={},h={},m=[],d=[],S={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},g=o.getAttribute("normal");g!==void 0&&!this.isNormalizedNormalAttribute(g)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(g)));let A=null;for(let M in o.attributes){if(M.slice(0,5)==="morph")continue;const L=o.attributes[M];if(M=S[M]||M.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(M)||(M="_"+M),n.attributes.has(this.getUID(L))){h[M]=n.attributes.get(this.getUID(L));continue}A=null;const y=L.array;M==="JOINTS_0"&&!(y instanceof Uint16Array)&&!(y instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),A=new vt(new Uint16Array(y),L.itemSize,L.normalized)):(y instanceof Uint32Array||y instanceof Int32Array)&&!M.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${M}" converted to type FLOAT.`),A=Ln.Utils.toFloat32BufferAttribute(L));const N=this.processAccessor(A||L,o);N!==null&&(M.startsWith("_")||this.detectMeshQuantization(M,L),h[M]=N,n.attributes.set(this.getUID(L),N))}if(g!==void 0&&o.setAttribute("normal",g),Object.keys(h).length===0)return null;if(t.morphTargetInfluences!==void 0&&t.morphTargetInfluences.length>0){const M=[],L=[],b={};if(t.morphTargetDictionary!==void 0)for(const y in t.morphTargetDictionary)b[t.morphTargetDictionary[y]]=y;for(let y=0;y<t.morphTargetInfluences.length;++y){const N={};let _=!1;for(const v in o.morphAttributes){if(v!=="position"&&v!=="normal"){_||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),_=!0);continue}const P=o.morphAttributes[v][y],O=v.toUpperCase(),Y=o.attributes[v];if(n.attributes.has(this.getUID(P,!0))){N[O]=n.attributes.get(this.getUID(P,!0));continue}const k=P.clone();if(!o.morphTargetsRelative)for(let V=0,z=P.count;V<z;V++)for(let q=0;q<P.itemSize;q++)q===0&&k.setX(V,P.getX(V)-Y.getX(V)),q===1&&k.setY(V,P.getY(V)-Y.getY(V)),q===2&&k.setZ(V,P.getZ(V)-Y.getZ(V)),q===3&&k.setW(V,P.getW(V)-Y.getW(V));N[O]=this.processAccessor(k,o),n.attributes.set(this.getUID(Y,!0),N[O])}d.push(N),M.push(t.morphTargetInfluences[y]),t.morphTargetDictionary!==void 0&&L.push(b[y])}p.weights=M,L.length>0&&(p.extras={},p.extras.targetNames=L)}const T=Array.isArray(t.material);if(T&&o.groups.length===0)return null;let f=!1;if(T&&o.index===null){const M=[];for(let L=0,b=o.attributes.position.count;L<b;L++)M[L]=L;o.setIndex(M),f=!0}const c=T?t.material:[t.material],C=T?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let M=0,L=C.length;M<L;M++){const b={mode:s,attributes:h};if(this.serializeUserData(o,b),d.length>0&&(b.targets=d),o.index!==null){let N=this.getUID(o.index);(C[M].start!==void 0||C[M].count!==void 0)&&(N+=":"+C[M].start+":"+C[M].count),n.attributes.has(N)?b.indices=n.attributes.get(N):(b.indices=this.processAccessor(o.index,o,C[M].start,C[M].count),n.attributes.set(N,b.indices)),b.indices===null&&delete b.indices}const y=await this.processMaterialAsync(c[C[M].materialIndex]);y!==null&&(b.material=y),m.push(b)}f===!0&&o.setIndex(null),p.primitives=m,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(M){M.writeMesh&&M.writeMesh(t,p)});const w=i.meshes.push(p)-1;return n.meshes.set(r,w),w}detectMeshQuantization(t,n){if(this.extensionsUsed[Jn])return;let i;switch(n.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}n.normalized&&(i+=" normalized");const a=t.split("_",1)[0];Wr[a]&&Wr[a].includes(i)&&(this.extensionsUsed[Jn]=!0,this.extensionsRequired[Jn]=!0)}processCamera(t){const n=this.json;n.cameras||(n.cameras=[]);const i=t.isOrthographicCamera,a={type:i?"orthographic":"perspective"};return i?a.orthographic={xmag:t.right*2,ymag:t.top*2,zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near}:a.perspective={aspectRatio:t.aspect,yfov:fi.degToRad(t.fov),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near},t.name!==""&&(a.name=t.type),n.cameras.push(a)-1}processAnimation(t,n){const i=this.json,a=this.nodeMap;i.animations||(i.animations=[]),t=Ln.Utils.mergeMorphTargetTracks(t.clone(),n);const r=t.tracks,o=[],s=[];for(let h=0;h<r.length;++h){const m=r[h],d=Pn.parseTrackName(m.name);let S=Pn.findNode(n,d.nodeName);const g=Xr[d.propertyName];if(d.objectName==="bones"&&(S.isSkinnedMesh===!0?S=S.skeleton.getBoneByName(d.objectIndex):S=void 0),!S||!g){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',m.name);continue}const A=1;let T=m.values.length/m.times.length;g===Xr.morphTargetInfluences&&(T/=S.morphTargetInfluences.length);let f;m.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(f="CUBICSPLINE",T/=3):m.getInterpolation()===os?f="STEP":f="LINEAR",s.push({input:this.processAccessor(new vt(m.times,A)),output:this.processAccessor(new vt(m.values,T)),interpolation:f}),o.push({sampler:s.length-1,target:{node:a.get(S),path:g}})}const p={name:t.name||"clip_"+i.animations.length,samplers:s,channels:o};return this.serializeUserData(t,p),i.animations.push(p),i.animations.length-1}processSkin(t){const n=this.json,i=this.nodeMap,a=n.nodes[i.get(t)],r=t.skeleton;if(r===void 0)return null;const o=t.skeleton.bones[0];if(o===void 0)return null;const s=[],p=new Float32Array(r.bones.length*16),h=new Xt;for(let d=0;d<r.bones.length;++d)s.push(i.get(r.bones[d])),h.copy(r.boneInverses[d]),h.multiply(t.bindMatrix).toArray(p,d*16);return n.skins===void 0&&(n.skins=[]),n.skins.push({inverseBindMatrices:this.processAccessor(new vt(p,16)),joints:s,skeleton:i.get(o)}),a.skin=n.skins.length-1}async processNodeAsync(t){const n=this.json,i=this.options,a=this.nodeMap;n.nodes||(n.nodes=[]);const r={};if(i.trs){const s=t.quaternion.toArray(),p=t.position.toArray(),h=t.scale.toArray();un(s,[0,0,0,1])||(r.rotation=s),un(p,[0,0,0])||(r.translation=p),un(h,[1,1,1])||(r.scale=h)}else t.matrixAutoUpdate&&t.updateMatrix(),fd(t.matrix)===!1&&(r.matrix=t.matrix.elements);if(t.name!==""&&(r.name=String(t.name)),this.serializeUserData(t,r),t.isMesh||t.isLine||t.isPoints){const s=await this.processMeshAsync(t);s!==null&&(r.mesh=s)}else t.isCamera&&(r.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);const o=n.nodes.push(r)-1;if(a.set(t,o),t.children.length>0){const s=[];for(let p=0,h=t.children.length;p<h;p++){const m=t.children[p];if(m.visible||i.onlyVisible===!1){const d=await this.processNodeAsync(m);d!==null&&s.push(d)}}s.length>0&&(r.children=s)}return await this._invokeAllAsync(function(s){s.writeNode&&s.writeNode(t,r)}),o}async processSceneAsync(t){const n=this.json,i=this.options;n.scenes||(n.scenes=[],n.scene=0);const a={};t.name!==""&&(a.name=t.name),n.scenes.push(a);const r=[];for(let o=0,s=t.children.length;o<s;o++){const p=t.children[o];if(p.visible||i.onlyVisible===!1){const h=await this.processNodeAsync(p);h!==null&&r.push(h)}}r.length>0&&(a.nodes=r),this.serializeUserData(t,a)}async processObjectsAsync(t){const n=new dr;n.name="AuxScene";for(let i=0;i<t.length;i++)n.children.push(t[i]);await this.processSceneAsync(n)}async processInputAsync(t){const n=this.options;t=t instanceof Array?t:[t],await this._invokeAllAsync(function(a){a.beforeParse&&a.beforeParse(t)});const i=[];for(let a=0;a<t.length;a++)t[a]instanceof dr?await this.processSceneAsync(t[a]):i.push(t[a]);i.length>0&&await this.processObjectsAsync(i);for(let a=0;a<this.skins.length;++a)this.processSkin(this.skins[a]);for(let a=0;a<n.animations.length;++a)this.processAnimation(n.animations[a],t[0]);await this._invokeAllAsync(function(a){a.afterParse&&a.afterParse(t)})}async _invokeAllAsync(t){for(let n=0,i=this.plugins.length;n<i;n++)await t(this.plugins[n])}}class hd{constructor(t){this.writer=t,this.name="KHR_lights_punctual"}writeNode(t,n){if(!t.isLight)return;if(!t.isDirectionalLight&&!t.isPointLight&&!t.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",t);return}const i=this.writer,a=i.json,r=i.extensionsUsed,o={};t.name&&(o.name=t.name),o.color=t.color.toArray(),o.intensity=t.intensity,t.isDirectionalLight?o.type="directional":t.isPointLight?(o.type="point",t.distance>0&&(o.range=t.distance)):t.isSpotLight&&(o.type="spot",t.distance>0&&(o.range=t.distance),o.spot={},o.spot.innerConeAngle=(1-t.penumbra)*t.angle,o.spot.outerConeAngle=t.angle),t.decay!==void 0&&t.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),t.target&&(t.target.parent!==t||t.target.position.x!==0||t.target.position.y!==0||t.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(a.extensions=a.extensions||{},a.extensions[this.name]={lights:[]},r[this.name]=!0);const s=a.extensions[this.name].lights;s.push(o),n.extensions=n.extensions||{},n.extensions[this.name]={light:s.length-1}}}class md{constructor(t){this.writer=t,this.name="KHR_materials_unlit"}async writeMaterialAsync(t,n){if(!t.isMeshBasicMaterial)return;const a=this.writer.extensionsUsed;n.extensions=n.extensions||{},n.extensions[this.name]={},a[this.name]=!0,n.pbrMetallicRoughness.metallicFactor=0,n.pbrMetallicRoughness.roughnessFactor=.9}}class _d{constructor(t){this.writer=t,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.clearcoat===0)return;const i=this.writer,a=i.extensionsUsed,r={};if(r.clearcoatFactor=t.clearcoat,t.clearcoatMap){const o={index:await i.processTextureAsync(t.clearcoatMap),texCoord:t.clearcoatMap.channel};i.applyTextureTransform(o,t.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=t.clearcoatRoughness,t.clearcoatRoughnessMap){const o={index:await i.processTextureAsync(t.clearcoatRoughnessMap),texCoord:t.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,t.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(t.clearcoatNormalMap){const o={index:await i.processTextureAsync(t.clearcoatNormalMap),texCoord:t.clearcoatNormalMap.channel};t.clearcoatNormalScale.x!==1&&(o.scale=t.clearcoatNormalScale.x),i.applyTextureTransform(o,t.clearcoatNormalMap),r.clearcoatNormalTexture=o}n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class gd{constructor(t){this.writer=t,this.name="KHR_materials_dispersion"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.dispersion===0)return;const a=this.writer.extensionsUsed,r={};r.dispersion=t.dispersion,n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class vd{constructor(t){this.writer=t,this.name="KHR_materials_iridescence"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.iridescence===0)return;const i=this.writer,a=i.extensionsUsed,r={};if(r.iridescenceFactor=t.iridescence,t.iridescenceMap){const o={index:await i.processTextureAsync(t.iridescenceMap),texCoord:t.iridescenceMap.channel};i.applyTextureTransform(o,t.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=t.iridescenceIOR,r.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1],t.iridescenceThicknessMap){const o={index:await i.processTextureAsync(t.iridescenceThicknessMap),texCoord:t.iridescenceThicknessMap.channel};i.applyTextureTransform(o,t.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class Ed{constructor(t){this.writer=t,this.name="KHR_materials_transmission"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;const i=this.writer,a=i.extensionsUsed,r={};if(r.transmissionFactor=t.transmission,t.transmissionMap){const o={index:await i.processTextureAsync(t.transmissionMap),texCoord:t.transmissionMap.channel};i.applyTextureTransform(o,t.transmissionMap),r.transmissionTexture=o}n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class Sd{constructor(t){this.writer=t,this.name="KHR_materials_volume"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;const i=this.writer,a=i.extensionsUsed,r={};if(r.thicknessFactor=t.thickness,t.thicknessMap){const o={index:await i.processTextureAsync(t.thicknessMap),texCoord:t.thicknessMap.channel};i.applyTextureTransform(o,t.thicknessMap),r.thicknessTexture=o}t.attenuationDistance!==1/0&&(r.attenuationDistance=t.attenuationDistance),r.attenuationColor=t.attenuationColor.toArray(),n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class Md{constructor(t){this.writer=t,this.name="KHR_materials_ior"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.ior===1.5)return;const a=this.writer.extensionsUsed,r={};r.ior=t.ior,n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class Td{constructor(t){this.writer=t,this.name="KHR_materials_specular"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.specularIntensity===1&&t.specularColor.equals(rd)&&!t.specularIntensityMap&&!t.specularColorMap)return;const i=this.writer,a=i.extensionsUsed,r={};if(t.specularIntensityMap){const o={index:await i.processTextureAsync(t.specularIntensityMap),texCoord:t.specularIntensityMap.channel};i.applyTextureTransform(o,t.specularIntensityMap),r.specularTexture=o}if(t.specularColorMap){const o={index:await i.processTextureAsync(t.specularColorMap),texCoord:t.specularColorMap.channel};i.applyTextureTransform(o,t.specularColorMap),r.specularColorTexture=o}r.specularFactor=t.specularIntensity,r.specularColorFactor=t.specularColor.toArray(),n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class xd{constructor(t){this.writer=t,this.name="KHR_materials_sheen"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.sheen==0)return;const i=this.writer,a=i.extensionsUsed,r={};if(t.sheenRoughnessMap){const o={index:await i.processTextureAsync(t.sheenRoughnessMap),texCoord:t.sheenRoughnessMap.channel};i.applyTextureTransform(o,t.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(t.sheenColorMap){const o={index:await i.processTextureAsync(t.sheenColorMap),texCoord:t.sheenColorMap.channel};i.applyTextureTransform(o,t.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=t.sheenRoughness,r.sheenColorFactor=t.sheenColor.toArray(),n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class Ad{constructor(t){this.writer=t,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(t,n){if(!t.isMeshPhysicalMaterial||t.anisotropy==0)return;const i=this.writer,a=i.extensionsUsed,r={};if(t.anisotropyMap){const o={index:await i.processTextureAsync(t.anisotropyMap)};i.applyTextureTransform(o,t.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=t.anisotropy,r.anisotropyRotation=t.anisotropyRotation,n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class Rd{constructor(t){this.writer=t,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(t,n){if(!t.isMeshStandardMaterial||t.emissiveIntensity===1)return;const a=this.writer.extensionsUsed,r={};r.emissiveStrength=t.emissiveIntensity,n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class bd{constructor(t){this.writer=t,this.name="EXT_materials_bump"}async writeMaterialAsync(t,n){if(!t.isMeshStandardMaterial||t.bumpScale===1&&!t.bumpMap)return;const i=this.writer,a=i.extensionsUsed,r={};if(t.bumpMap){const o={index:await i.processTextureAsync(t.bumpMap),texCoord:t.bumpMap.channel};i.applyTextureTransform(o,t.bumpMap),r.bumpTexture=o}r.bumpFactor=t.bumpScale,n.extensions=n.extensions||{},n.extensions[this.name]=r,a[this.name]=!0}}class Cd{constructor(t){this.writer=t,this.name="EXT_mesh_gpu_instancing"}writeNode(t,n){if(!t.isInstancedMesh)return;const i=this.writer,a=t,r=new Float32Array(a.count*3),o=new Float32Array(a.count*4),s=new Float32Array(a.count*3),p=new Xt,h=new Ge,m=new is,d=new Ge;for(let g=0;g<a.count;g++)a.getMatrixAt(g,p),p.decompose(h,m,d),h.toArray(r,g*3),m.toArray(o,g*4),d.toArray(s,g*3);const S={TRANSLATION:i.processAccessor(new vt(r,3)),ROTATION:i.processAccessor(new vt(o,4)),SCALE:i.processAccessor(new vt(s,3))};a.instanceColor&&(S._COLOR_0=i.processAccessor(a.instanceColor)),n.extensions=n.extensions||{},n.extensions[this.name]={attributes:S},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}}Ln.Utils={insertKeyframe:function(e,t){const i=e.getValueSize(),a=new e.TimeBufferType(e.times.length+1),r=new e.ValueBufferType(e.values.length+i),o=e.createInterpolant(new e.ValueBufferType(i));let s;if(e.times.length===0){a[0]=t;for(let p=0;p<i;p++)r[p]=0;s=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<.001)return 0;a[0]=t,a.set(e.times,1),r.set(o.evaluate(t),0),r.set(e.values,i),s=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<.001)return e.times.length-1;a[a.length-1]=t,a.set(e.times,0),r.set(e.values,0),r.set(o.evaluate(t),e.values.length),s=a.length-1}else for(let p=0;p<e.times.length;p++){if(Math.abs(e.times[p]-t)<.001)return p;if(e.times[p]<t&&e.times[p+1]>t){a.set(e.times.slice(0,p+1),0),a[p+1]=t,a.set(e.times.slice(p+1),p+2),r.set(e.values.slice(0,(p+1)*i),0),r.set(o.evaluate(t),(p+1)*i),r.set(e.values.slice((p+1)*i),(p+2)*i),s=p+1;break}}return e.times=a,e.values=r,s},mergeMorphTargetTracks:function(e,t){const n=[],i={},a=e.tracks;for(let r=0;r<a.length;++r){let o=a[r];const s=Pn.parseTrackName(o.name),p=Pn.findNode(t,s.nodeName);if(s.propertyName!=="morphTargetInfluences"||s.propertyIndex===void 0){n.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(ss)}const h=p.morphTargetInfluences.length,m=p.morphTargetDictionary[s.propertyIndex];if(m===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+s.propertyIndex);let d;if(i[p.uuid]===void 0){d=o.clone();const g=new d.ValueBufferType(h*d.times.length);for(let A=0;A<d.times.length;A++)g[A*h+m]=d.values[A];d.name=(s.nodeName||"")+".morphTargetInfluences",d.values=g,i[p.uuid]=d,n.push(d);continue}const S=o.createInterpolant(new o.ValueBufferType(1));d=i[p.uuid];for(let g=0;g<d.times.length;g++)d.values[g*h+m]=S.evaluate(d.times[g]);for(let g=0;g<o.times.length;g++){const A=this.insertKeyframe(d,o.times[g]);d.values[A*h+m]=o.values[g]}}return e.tracks=n,e},toFloat32BufferAttribute:function(e){const t=new vt(new Float32Array(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return t.array.set(e.array),t;for(let n=0,i=e.count;n<i;n++)for(let a=0;a<e.itemSize;a++)t.setComponent(n,a,e.getComponent(n,a));return t}};const yd=Object.freeze(Object.defineProperty({__proto__:null,GLTFExporter:Ln},Symbol.toStringTag,{value:"Module"}));export{yd as G,Ta as R,Pd as W,Ld as f,Ud as m};
