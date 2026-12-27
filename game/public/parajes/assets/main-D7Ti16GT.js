import{$r as e,$t as t,Ai as n,Ar as r,At as i,Bn as a,Br as o,Bt as s,Ci as c,Cr as l,Ct as u,D as d,Di as f,Dr as p,Dt as m,E as h,Ei as g,Er as _,Et as v,Ft as y,Gr as b,Gt as x,Hi as S,Hn as C,Hr as w,Ht as T,I as E,Ir as D,It as O,Jr as k,Jt as A,Ki as j,Kr as M,Kt as N,Li as ee,Ln as te,Lr as P,Lt as ne,Mi as re,N as F,Ni as ie,Nr as I,Oi as ae,Or as oe,Pi as se,Pt as ce,Qn as le,Qr as ue,Qt as de,Ri as fe,Rn as pe,Rr as me,Rt as he,Si as ge,Sr as _e,St as ve,Ti as ye,Tr as be,Tt as xe,Un as Se,Ur as Ce,Ut as we,Vi as Te,Vr as Ee,Vt as De,Wi as Oe,Wn as ke,Wr as Ae,Wt as je,Xn as L,Xr as Me,Xt as Ne,Yn as Pe,Yr as Fe,Yt as R,Zn as Ie,Zr as z,Zt as B,_ as Le,_i as Re,_r as ze,_t as Be,a as Ve,ai as He,ar as Ue,at as We,bi as Ge,br as Ke,bt as qe,c as Je,ci as Ye,d as Xe,di as Ze,dr as Qe,dt as $e,ei as et,en as tt,er as nt,f as rt,fi as it,fr as at,ft as ot,g as st,gi as V,gr as ct,gt as lt,h as ut,hi as dt,hr as ft,ht as pt,i as mt,ii as ht,ir as gt,jt as _t,ki as vt,kr as yt,kt as bt,l as H,li as xt,lr as St,lt as Ct,m as wt,mi as Tt,mr as U,mt as Et,n as Dt,ni as Ot,nn as kt,nr as At,o as jt,oi as Mt,on as Nt,ot as Pt,pi as Ft,pr as It,pt as Lt,qi as W,qr as Rt,qt as zt,r as Bt,ri as Vt,rt as Ht,s as Ut,si as Wt,sn as Gt,sr as Kt,st as qt,t as Jt,ti as Yt,tr as Xt,ui as Zt,ur as Qt,ut as G,vi as $t,vr as en,vt as tn,wi as nn,wr as rn,wt as an,xr as on,xt as sn,yi as cn,yr as ln,yt as un,zi as dn,zn as fn,zr as pn,zt as mn}from"./partida-JhHT92N6.js";import{A as hn,B as gn,C as _n,D as vn,E as yn,F as bn,G as xn,H as Sn,I as Cn,J as wn,K as Tn,L as En,M as Dn,N as On,O as kn,P as An,R as jn,S as Mn,T as Nn,U as Pn,V as Fn,W as In,Y as Ln,_ as Rn,a as zn,b as Bn,c as Vn,d as Hn,f as Un,h as Wn,j as Gn,k as Kn,l as qn,m as Jn,o as Yn,p as Xn,q as Zn,r as Qn,s as $n,t as er,u as tr,v as nr,w as rr,x as ir,y as ar,z as or}from"./miniaturas-DmJFgQQ1.js";import{a as sr,i as cr,n as lr,o as ur,r as dr,t as fr}from"./index-UtM_5dun.js";function pr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new s},alphaMap:{value:null},alphaMapTransform:{value:new s},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new s}},envmap:{envMap:{value:null},envMapRotation:{value:new s},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new s}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new s}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new s},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new s},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new s},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new s}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new s}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new s}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new s},alphaTest:{value:0},uvTransform:{value:new s}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new s},alphaMap:{value:null},alphaMapTransform:{value:new s},alphaTest:{value:0}}},hr={basic:{uniforms:p([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:p([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:p([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:p([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:p([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:p([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:p([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:p([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:p([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:p([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:p([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new s},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new s}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:p([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:p([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};hr.physical={uniforms:p([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new s},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new s},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new s},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new s},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new s},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new s},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new s},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new s},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new s},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new s},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new s},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new s},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new s}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var gr={r:0,b:0,g:0},_r=new De,vr=new s;vr.set(-1,0,0,0,1,0,0,0,1);function yr(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new T(new We(1,1,1),new le({name:`BackgroundCubeMaterial`,uniforms:ln(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_r.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vr),l.material.toneMapped=$e.getTransfer(i.colorSpace)!==L,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new T(new tt(2,2),new le({name:`BackgroundMaterial`,uniforms:ln(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=$e.getTransfer(i.colorSpace)!==L,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(gr,be(e)),n.buffers.color.setClear(gr.r,gr.g,gr.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function br(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function xr(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Sr(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(yt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&yt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&yt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Cr(e){let n=this,r=null,i=0,a=!1,o=!1,c=new t,l=new s,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||i!==0||a;return a=t,i=e.length,n},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(e,t){r=f(e,t,0)},this.setState=function(t,n,s){let c=t.clippingPlanes,l=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!a||c===null||c.length===0||o&&!p)o?f(null):d();else{let e=o?0:i,t=e*4,a=m.clippingState||null;u.value=a,a=f(c,n,t,s);for(let e=0;e!==t;++e)a[e]=r[e];m.clippingState=a,this.numIntersection=l?this.numPlanes:0,this.numPlanes+=e}};function d(){u.value!==r&&(u.value=r,u.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function f(e,t,r,i){let a=e===null?0:e.length,o=null;if(a!==0){if(o=u.value,i!==!0||o===null){let n=r+a*4,i=t.matrixWorldInverse;l.getNormalMatrix(i),(o===null||o.length<n)&&(o=new Float32Array(n));for(let t=0,n=r;t!==a;++t,n+=4)c.copy(e[t]).applyMatrix4(i,l),c.normal.toArray(o,n),o[n+3]=c.constant}u.value=o,u.needsUpdate=!0}return n.numPlanes=a,n.numIntersection=0,o}}var wr=class extends ze{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Et(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new We(5,5,5),i=new le({name:`CubemapFromEquirect`,uniforms:ln(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new T(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=y),new ot(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tr=256,Er=3,Dr=20,Or=256,kr=16,Ar=3,jr=new U,Mr=new G,Nr=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ot(1,10,null),this._boxMesh=new T(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=jr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Mr));let h=new ot(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Br(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tr,l(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Tr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pr(e,!1,!1),n=Math.log2(e)-Er;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pr(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Br()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zr()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ir(),this._integrationMaterial=Lr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/kr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ar)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Or*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rr());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Pr(e,t,n){return new wr(e,{minFilter:O,generateMipmaps:t,type:i,colorSpace:he,depthBuffer:n})}function Fr(e,t,n){return new le({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ir(){return Fr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Or}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lr(){return Fr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rr(){return Fr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dr}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zr(){return Fr(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Br(){return Fr(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new wr(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Nr(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Nr(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Hr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&r(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ur(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?At:Xt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Wr(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Gr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:_e(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Kr(e,t,n){let r=new WeakMap,i=new ft;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new lt(h,p,m,u);g.type=xe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new It(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function qr(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Jr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Yr(e,t,n,r,a,o){let s=new ze(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new qt;d.setAttribute(`position`,new an([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new an([0,2,0,0,2,0],2));let f=new fn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new T(d,f),m=new B(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=s.width,n=s.height;b.length>0&&c===null&&(c=new ze(t,n,{type:i,depthBuffer:!1,stencilBuffer:!1}),l=new ze(t,n,{type:i,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new qe(t,n),o===!0&&(u.format=un,u.type=Kt)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(s),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=s,r=c;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},$e.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Jr[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var Xr=new nt,Zr=new qe(1,1),Qr=new Lt(1),$r=new lt,ei=new pt,ti=new Et,ni=[],ri=[],ii=new Float32Array(16),ai=new Float32Array(9),oi=new Float32Array(4);function si(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ni[i];if(a===void 0&&(a=new Float32Array(i),ni[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ci(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function li(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ui(e,t){let n=ri[t];n===void 0&&(n=new Int32Array(t),ri[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function di(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ci(n,t))return;e.uniform2fv(this.addr,t),li(n,t)}}function pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ci(n,t))return;e.uniform3fv(this.addr,t),li(n,t)}}function mi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ci(n,t))return;e.uniform4fv(this.addr,t),li(n,t)}}function hi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ci(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),li(n,t)}else{if(ci(n,r))return;oi.set(r),e.uniformMatrix2fv(this.addr,!1,oi),li(n,r)}}function gi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ci(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),li(n,t)}else{if(ci(n,r))return;ai.set(r),e.uniformMatrix3fv(this.addr,!1,ai),li(n,r)}}function _i(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ci(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),li(n,t)}else{if(ci(n,r))return;ii.set(r),e.uniformMatrix4fv(this.addr,!1,ii),li(n,r)}}function vi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ci(n,t))return;e.uniform2iv(this.addr,t),li(n,t)}}function bi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ci(n,t))return;e.uniform3iv(this.addr,t),li(n,t)}}function xi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ci(n,t))return;e.uniform4iv(this.addr,t),li(n,t)}}function Si(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ci(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ci(n,t))return;e.uniform2uiv(this.addr,t),li(n,t)}}function wi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ci(n,t))return;e.uniform3uiv(this.addr,t),li(n,t)}}function Ti(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ci(n,t))return;e.uniform4uiv(this.addr,t),li(n,t)}}function Ei(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Di(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ei(Zr):Xr,n.setTexture2D(t||a,i)}function Oi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ei,i)}function ki(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ei(Qr):ti,n.setTextureCube(t||a,i)}function Ai(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||$r,i)}function ji(e){switch(e){case 5126:return di;case 35664:return fi;case 35665:return pi;case 35666:return mi;case 35674:return hi;case 35675:return gi;case 35676:return _i;case 5124:case 35670:return vi;case 35667:case 35671:return yi;case 35668:case 35672:return bi;case 35669:case 35673:return xi;case 5125:return Si;case 36294:return Ci;case 36295:return wi;case 36296:return Ti;case 35678:case 36198:case 36298:case 36306:case 35682:return Di;case 35679:case 36299:case 36307:return Oi;case 35680:case 36300:case 36308:case 36293:return ki;case 36289:case 36303:case 36311:case 36292:return Ai}}function Mi(e,t){e.uniform1fv(this.addr,t)}function Ni(e,t){let n=si(t,this.size,2);e.uniform2fv(this.addr,n)}function Pi(e,t){let n=si(t,this.size,3);e.uniform3fv(this.addr,n)}function Fi(e,t){let n=si(t,this.size,4);e.uniform4fv(this.addr,n)}function Ii(e,t){let n=si(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Li(e,t){let n=si(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ri(e,t){let n=si(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zi(e,t){e.uniform1iv(this.addr,t)}function Bi(e,t){e.uniform2iv(this.addr,t)}function Vi(e,t){e.uniform3iv(this.addr,t)}function Hi(e,t){e.uniform4iv(this.addr,t)}function Ui(e,t){e.uniform1uiv(this.addr,t)}function Wi(e,t){e.uniform2uiv(this.addr,t)}function Gi(e,t){e.uniform3uiv(this.addr,t)}function Ki(e,t){e.uniform4uiv(this.addr,t)}function qi(e,t,n){let r=this.cache,i=t.length,a=ui(n,i);ci(r,a)||(e.uniform1iv(this.addr,a),li(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ei(Zr):Xr;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ji(e,t,n){let r=this.cache,i=t.length,a=ui(n,i);ci(r,a)||(e.uniform1iv(this.addr,a),li(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ei,a[e])}function Yi(e,t,n){let r=this.cache,i=t.length,a=ui(n,i);ci(r,a)||(e.uniform1iv(this.addr,a),li(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ei(Qr):ti;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Xi(e,t,n){let r=this.cache,i=t.length,a=ui(n,i);ci(r,a)||(e.uniform1iv(this.addr,a),li(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||$r,a[e])}function Zi(e){switch(e){case 5126:return Mi;case 35664:return Ni;case 35665:return Pi;case 35666:return Fi;case 35674:return Ii;case 35675:return Li;case 35676:return Ri;case 5124:case 35670:return zi;case 35667:case 35671:return Bi;case 35668:case 35672:return Vi;case 35669:case 35673:return Hi;case 5125:return Ui;case 36294:return Wi;case 36295:return Gi;case 36296:return Ki;case 35678:case 36198:case 36298:case 36306:case 35682:return qi;case 35679:case 36299:case 36307:return Ji;case 35680:case 36300:case 36308:case 36293:return Yi;case 36289:case 36303:case 36311:case 36292:return Xi}}var Qi=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ji(t.type)}},$i=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zi(t.type)}},ea=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ta=/(\w+)(\])?(\[|\.)?/g;function na(e,t){e.seq.push(t),e.map[t.id]=t}function ra(e,t,n){let r=e.name,i=r.length;for(ta.lastIndex=0;;){let a=ta.exec(r),o=ta.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){na(n,l===void 0?new Qi(s,e,t):new $i(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ea(s),na(n,e)),n=e}}}var ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ra(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function aa(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var oa=37297,sa=0;function ca(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var la=new s;function ua(e){$e._getMatrix(la,$e.workingColorSpace,e);let t=`mat3( ${la.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(e)){case mn:return[t,`LinearTransferOETF`];case L:return[t,`sRGBTransferOETF`];default:return yt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function da(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ca(e.getShaderSource(t),r)}return i}function fa(e,t){let n=ua(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var pa={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ma(e,t){let n=pa[t];return n===void 0?(yt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ha=new U;function ga(){return $e.getLuminanceCoefficients(ha),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ha.x.toFixed(4)}, ${ha.y.toFixed(4)}, ${ha.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function _a(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ba).join(`
`)}function va(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ya(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ba(e){return e!==``}function xa(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sa(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ca=/^[ \t]*#include +<([\w\d./]+)>/gm;function wa(e){return e.replace(Ca,Ta)}function Ta(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return wa(n)}var Ea=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Da(e){return e.replace(Ea,Oa)}function Oa(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ka(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Aa={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ja(e){return Aa[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ma={302:`ENVMAP_MODE_REFRACTION`};function Na(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ma[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Pa={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Fa(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Pa[e.combine]||`ENVMAP_BLENDING_NONE`}function Ia(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ja(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Na(n),d=Fa(n),f=_a(n),p=va(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ba).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ba).join(`
`),g.length>0&&(g+=`
`)):(h=[ka(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ba).join(`
`),g=[ka(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:ma(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,fa(`linearToOutputTexel`,n.outputColorSpace),ga(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ba).join(`
`)),o=wa(o),o=xa(o,n),o=Sa(o,n),s=wa(s),s=xa(s,n),s=Sa(s,n),o=Da(o),s=Da(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=aa(i,i.VERTEX_SHADER,v),x=aa(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=da(i,b,`vertex`),n=da(i,x,`fragment`);_e(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):yt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ia(i,m),w=ya(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,oa)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sa++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var La=0,Ra=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new za(e),t.set(e,n)),n}},za=class{constructor(e){this.id=La++,this.code=e,this.usedTimes=0}};function Ba(e){return e===1030||e===37490||e===36285}function Va(e,t,n,r,i,a){let o=new ce,s=new Ra,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&yt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=hr[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,F=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,L=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?R.length-1:null,envMapSize:ne?R[0].width:null,aoMap:re,lightMap:F,bumpMap:ie,normalMap:I,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&Ba(i.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(I||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||L),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&$e.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&$e.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=hr[t];n=gt.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ia(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ha(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ua(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ga(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ua),r.length>1&&r.sort(t||Wa),i.length>1&&i.sort(t||Wa)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ka(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ga,e.set(t,[i])):n>=r.length?(i=new Ga,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function qa(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Ja(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ya=0;function Xa(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Za(e){let t=new qa,n=Ja(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new De,o=new De;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Xa);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ya++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Qa(e){let t=new Za(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function $a(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Qa(e),t.set(n,[a])):r>=i.length?(a=new Qa(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var eo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,to=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,no=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ro=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],io=new De,ao=new U,oo=new U;function so(e,t,n){let r=new v,a=new It,o=new It,s=new ft,c=new je,l=new x,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:eo,fragmentShader:to}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new qt;h.setAttribute(`position`,new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new T(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(yt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=b!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){yt(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let h=f.getFrameExtents();a.multiply(h),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/h.x),a.x=o.x*h.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/h.y),a.y=o.y*h.y,f.mapSize.y=o.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){yt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ze(a.x,a.y,{format:te,type:i,minFilter:y,magFilter:y,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new qe(a.x,a.y,xe),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=tn,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=A,f.map.depthTexture.magFilter=A}else u.isPointLight?(f.map=new wr(a.x),f.map.depthTexture=new Lt(a.x,St)):(f.map=new ze(a.x,a.y),f.map.depthTexture=new qe(a.x,a.y,St)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=tn,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=y,f.map.depthTexture.magFilter=y):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=A,f.map.depthTexture.magFilter=A);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==a.x||f.map.height!==a.y)&&f.map.setSize(a.x,a.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let v=f.camera.layers.mask&4294967294?f.camera.layers:c.layers;for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ao.setFromMatrixPosition(u.matrixWorld),e.position.copy(ao),oo.copy(e.position),oo.add(no[t]),e.up.copy(ro[t]),e.lookAt(oo),e.updateMatrixWorld(),n.makeTranslation(-ao.x,-ao.y,-ao.z),io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(io,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,v,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}b=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let o=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new ze(a.x,a.y,{format:te,type:i}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,o,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,o,m,g,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function co(e,t){function n(){let t=!1,n=new ft,r=null,i=new ft(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ke[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=ee>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),ie=new ft().fromArray(re),I=new ft().fromArray(F);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),ge(!1),ve(1),se(e.CULL_FACE),me(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_e(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:_e(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:_e(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:_e(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(N&&e.lineWidth(t),k=t)}function be(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function xe(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+M-1),P!==t&&(e.activeTexture(t),P=t)}function Ce(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+M-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function L(){try{e.texStorage2D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){_e(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function R(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function z(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:Pe,pixelStorei:R,getParameter:Fe,updateUBOMapping:B,uniformBlockBinding:Le,texStorage2D:L,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Ie,viewport:z,reset:Re}}function lo(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):on(`canvas`)}function v(e,t,n){let r=1,i=Ie(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),yt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&yt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];yt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||yt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mn:$e.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,yt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function k(e){M(e.target)}function j(e){N(e.target)}function M(e){e.removeEventListener(`dispose`,k),D(e),te(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function N(e){e.removeEventListener(`dispose`,j),D(e),re(e)}function ee(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):M(t))}m.clear(),d.clear()}function te(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&M(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function ie(){F=0}function I(){return F}function ae(e){F=e}function oe(){let e=F;return e>=i.maxTextures&&yt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&Pe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)yt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)yt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ue(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[Se]:e.REPEAT,[Ct]:e.CLAMP_TO_EDGE,[zt]:e.MIRRORED_REPEAT},pe={[A]:e.NEAREST,[Ne]:e.NEAREST_MIPMAP_NEAREST,[R]:e.NEAREST_MIPMAP_LINEAR,[y]:e.LINEAR,[ne]:e.LINEAR_MIPMAP_NEAREST,[O]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&yt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),E(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=se(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=$e.getPrimaries($e.workingColorSpace),r=o.colorSpace===``?null:$e.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Fe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=C(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,S=u.dataReady,E=T(o,t);if(o.isDepthTexture)m=w(o.format===un,o.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),S&&ye(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(S){if(o.layerUpdates.size>0){let t=rn(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),S){if(o.layerUpdates.size>0){let i=rn(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=Ie(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(y){let r=Ie(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);b(o)&&o.mipmapsAutoUpdate===!0&&x(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=$e.getPrimaries($e.workingColorSpace),r=o.colorSpace===``?null:$e.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),y=C(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=T(o,h);he(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(y=w(o.format===un,o.type),E){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,_,null)}}else if(f){S&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,_,i.data):g===null?yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,S&&E){k.length>0&&O++;let t=Ie(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,g,_,i.data)}}else{S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,g,_,i.image[t])}}}b(o)&&o.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,L(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=C(o.internalFormat,c,l,o.normalized,o.colorSpace);Me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=L(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function De(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)}function Oe(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=L(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)?x(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),b(a)&&x(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)?x(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)}function ke(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}}let Ae=[];function je(t){if(t.samples>0){if(Me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ae.length=0,Ae.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ae.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function L(e){return Math.min(i.maxSamples,e.samples)}function Me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Pe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&($e.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&yt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):_e(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ie(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=oe,this.resetTextureUnits=ie,this.getTextureUnits=I,this.setTextureUnits=ae,this.setTexture2D=ce,this.setTexture2DArray=le,this.setTexture3D=ue,this.setTextureCube=de,this.rebindTextures=De,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Me,this.dispose=ee}function uo(e,t){function n(n,r=``){let i,a=$e.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var fo=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,po=`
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

}`,mo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new u(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new le({vertexShader:fo,fragmentShader:po,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new T(new tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ho=class extends ve{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new mo,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new It,w=null,T=null,E=new de;E.viewport=new ft;let D=new de;D.viewport=new ft;let O=[E,D],k=new Ht,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new en,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new en,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new en,x[e]=t),t.getHandSpace()};function M(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}A=null,j=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&yt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&yt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?un:tn,a=v.stencil?Kt:St);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ze(f.textureWidth,f.textureHeight,{format:Nt,type:Ue,depthTexture:new qe(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ze(p.framebufferWidth,p.framebufferHeight,{format:Nt,type:Ue,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;te(k,i);for(let e=0;e<a.length;e++)te(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),P(e,k,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=kt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return _[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new de,o.layers.enable(n),o.viewport=new ft,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new u,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let F=new pr;F.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},go=new De,_o=new s;_o.set(-1,0,0,0,1,0,0,0,1);function vo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,be(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(go.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_o),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function yo(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?yt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):yt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var bo=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xo=null;function So(){return xo===null&&(xo=new Be(bo,16,16,te,i),xo.name=`DFG_LUT`,xo.minFilter=y,xo.magFilter=y,xo.wrapS=Ct,xo.wrapT=Ct,xo.generateMipmaps=!1,xo.needsUpdate=!0),xo}var Co=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Ue}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=o;let g=p,y=new Set([Gt,pe,C]),b=new Set([Ue,St,at,Kt,Qt,Qe]),x=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,E=null,D=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,ee=null,te=null,P=null;this._outputColorSpace=Pe;let ne=0,re=0,F=null,ie=-1,I=null,ae=new ft,se=new ft,ce=null,le=new G(0),ue=0,de=t.width,fe=t.height,me=1,he=null,ge=null,ve=new ft(0,0,de,fe),ye=new ft(0,0,de,fe),be=!1,xe=new v,Se=new m,Ce=!1,we=!1,Te=new De,Ee=new U,Oe=new ft,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return F===null?me:1}let L=n;function Me(e,n){return t.getContext(e,n)}let Ne,Fe,R,Ie,z,B,Le,Re,Be,Ve,He,We,Ge,qe,Je,Ye,Xe,Ze,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,V,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),L===null){let t=`webgl2`;if(L=Me(t,e),L===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,V,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),_e(`WebGLRenderer: `+e.message),e}function ot(){Ne=new Hr(L),Ne.init(),nt=new uo(L,Ne),Fe=new Sr(L,Ne,e,nt),R=new co(L,Ne),Fe.reversedDepthBuffer&&f&&R.buffers.depth.setReversed(!0),ee=L.createFramebuffer(),te=L.createFramebuffer(),P=L.createFramebuffer(),Ie=new Gr(L),z=new Ha,B=new lo(L,Ne,R,z,Fe,nt,Ie),Le=new Vr(j),Re=new mr(L),rt=new br(L,Re),Be=new Ur(L,Re,Ie,rt),Ve=new qr(L,Be,Re,rt,Ie),Ze=new Kr(L,Fe,B),Je=new Cr(z),He=new Va(j,Le,Ne,Fe,rt,Je),We=new vo(j,z),Ge=new Ka,qe=new $a(Ne),Xe=new yr(j,Le,R,Ve,h,c),Ye=new so(j,Ve,Fe),it=new yo(L,Ie,Fe,R),et=new xr(L,Ne,Ie),tt=new Wr(L,Ne,Ie),Ie.programs=He.programs,j.capabilities=Fe,j.extensions=Ne,j.properties=z,j.renderLists=Ge,j.shadowMap=Ye,j.state=R,j.info=Ie}g!==1009&&(A=new Yr(g,t.width,t.height,s,r,a));let st=new ho(j,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){st.isPresenting?yt(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*me,fe*me).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)_e(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){yt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),R.viewport(ae.copy(ve).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),R.scissor(se.copy(ye).multiplyScalar(je()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){R.setScissorTest(be=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=y.has(t)}if(e){let e=F.texture.type,t=b.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,L.clearBufferuiv(L.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,L.clearBufferiv(L.COLOR,0,S))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,V,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Xe.dispose(),Ge.dispose(),qe.dispose(),B.dispose(),z.dispose(),Le.dispose(),Ve.dispose(),Be.dispose(),rt.dispose(),it.dispose(),He.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,vt),st.removeEventListener(`sessionend`,bt),H.stop()};function V(e){e.preventDefault(),_(`WebGLRenderer: Context Lost.`),M=!0}function lt(){_(`WebGLRenderer: Context Restored.`),M=!1;let e=Ie.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;ot(),Ie.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ut(e){_e(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),pt(t)}function pt(e){mt(e),z.remove(e)}function mt(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=Re.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*je()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*je()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ce===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),E=qe.get(n),E.init(t),k.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),Ce===!0&&Je.setGlobalState(this.clippingPlanes,t),N!==null&&Ye.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),E=k.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){H.stop()}function bt(){H.start()}let H=new pr;H.setAnimationLoop(_t),typeof self<`u`&&H.setContext(self),this.setAnimationLoop=function(e){gt=e,st.setAnimationLoop(e),e===null?H.stop():H.start()},st.addEventListener(`sessionstart`,vt),st.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){_e(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=A!==null&&(F===null||n)&&A.begin(j,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,F),E=qe.get(e,k.length),E.init(t),E.state.textureUnits=B.getTextureUnits(),k.push(E),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,ct,t.reversedDepth),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),T=Ge.get(e,D.length),T.init(),D.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,j.sortObjects)}xt(e,t,0,j.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),j.sortObjects===!0&&T.sort(he,ge),Ae=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ae&&Xe.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Je.beginShadows();let i=E.state.shadowsArray;if(Ye.render(i,e,t),Ce===!0&&Je.endShadows(),(r&&A.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];wt(n,r,e,a)}Ae&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(T,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Ae&&Xe.render(e),Ct(T,e,t)}F!==null&&re===0&&(B.updateMultisampleRenderTarget(F),B.updateRenderTargetMipmap(F)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),rt.resetDefaultState(),ie=-1,I=null,k.pop(),k.length>0?(E=k[k.length-1],B.setTextureUnits(E.state.textureUnits),Ce===!0&&Je.setGlobalState(j.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,N!==null&&N.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Ve.update(e),a=e.material;a.visible&&T.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&T.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),Ce===!0&&Je.setGlobalState(j.clippingPlanes,n),r&&R.viewport(ae.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new ze(1,1,{generateMipmaps:!0,type:e?i:Ue,minFilter:O,samples:Math.max(4,Fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let o=E.state.transmissionRenderTarget[r.id],s=r.viewport||ae;o.setSize(s.z*j.transmissionResolutionScale,s.w*j.transmissionResolutionScale);let c=j.getRenderTarget(),l=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(o),j.getClearColor(le),ue=j.getClearAlpha(),ue<1&&j.setClearColor(16777215,.5),j.clear(),Ae&&Xe.render(n);let d=j.toneMapping;j.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),Ce===!0&&Je.setGlobalState(j.clippingPlanes,r),Tt(e,n,r),B.updateMultisampleRenderTarget(o),B.updateRenderTargetMipmap(o),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(o),B.updateRenderTargetMipmap(o))}j.setRenderTarget(c,l,u),j.setClearColor(le,ue),f!==void 0&&(r.viewport=f),j.toneMapping=d}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=ke);let r=z.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=He.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ia.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=ke),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?j.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:$e.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=E.state.lights;if(Ce===!0&&(we===!0||e!==I)){let t=e===I&&r.id===ie;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(R.useProgram(S.program)&&(C=!0,T=!0,D=!0),r.id!==ie&&(ie=r.id,T=!0),C||I!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(L,`projectionMatrix`,e.projectionMatrix),O.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(L,Ee.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&O.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),I!==e&&(I=e,T=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&O.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&O.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&O.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){O.setOptional(L,i,`bindMatrix`),O.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(L,i,`batchingTexture`),O.setValue(L,`batchingTexture`,i._matricesTexture,B),O.setOptional(L,i,`batchingIdTexture`),O.setValue(L,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=So()),T){if(O.setValue(L,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Nt(k,D),a&&r.fog===!0&&We.refreshFogUniforms(k,a),We.refreshMaterialUniforms(k,r,me,fe,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}ia.upload(L,At(v),k,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ia.upload(L,At(v),k,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(L,`center`,i.center),O.setValue(L,`modelViewMatrix`,i.modelViewMatrix),O.setValue(L,`normalMatrix`,i.normalMatrix),O.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,R.viewport(ae),R.scissor(se),R.setScissorTest(ce),ie=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else ae.copy(ve).multiplyScalar(me).floor(),se.copy(ye).multiplyScalar(me).floor(),ce=be;if(n!==0&&(r=ee),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ae),R.scissor(se),R.setScissorTest(ce),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function Ft(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){_e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){_e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){_e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=F===null?null:z.get(F).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=F===null?null:z.get(F).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await oe(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,te),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,P);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ne=0,re=0,F=null,R.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};function wo(e,t){let n=[],r=new Set;for(let[i,a]of t){let t=e.cells.get(i);if(!a.trim()||r.has(i)||t?.def.kind!==`lago`)continue;let o=Zt(e,t.cell);if(o.length<6)continue;let s=new Set(o.map(H)),c=En({q:0,r:0},jn);for(let e of o)r.add(H(e)),c.add(En(e));c.x/=o.length,c.z/=o.length;let l=-1/0,u=c;for(let e of o){let t=En(e,jn),n=ut(e).filter(e=>s.has(H(e))).length-t.distanceTo(c)/5;n>l&&(l=n,u=t)}u.add(c.sub(u).clampLength(0,.95)),n.push({nombre:a,centro:u,agua:s})}return n.sort((e,t)=>t.agua.size-e.agua.size)}function To({centro:e,agua:t},n){let r=Math.cos(n),i=-Math.sin(n);for(let n=1;n<=15;n+=.4)if(!t.has(H(Ve(e.x+n*r,e.z+n*i)))||!t.has(H(Ve(e.x-n*r,e.z-n*i))))return 2*n;return 30}function Eo(e,t){return{ancho:To(e,t),alto:To(e,t+Math.PI/2)}}var Do=[];function Oo(e,t,n,r,i=Do,a=[],o=Eo(t,e.yaw)){if(e.currentView===`port`||e.currentView===`home`||!n||!r)return;let{x:s,y:c,visible:l}=e.project(t.centro),{left:u,right:d,top:f,bottom:p}=e.area;if(!l||s<u||s>d||c<f||c>p)return;let m=-t.centro.clone().applyMatrix4(e.cam.matrixWorldInverse).z,h=e.focal/m,g=Math.min(1.08,.69+h/65,o.ancho*h/n,o.alto*h*Math.sin(e.tilt)/r),_=Cn(Math.min((g-.59)*6,(e.tilt-.6)*6,(e.distance-8)/4),0,1);if(!_)return;let v=n*g/2+7,y=r*g/2+5;if(!(s-v<u||s+v>d||c-y<f||c+y>p)&&!a.some(e=>Math.abs(e.x-s)<v+e.rx&&Math.abs(e.y-c)<y+e.ry)&&!i.some(e=>Math.abs(e.x-s)<v+e.radio&&Math.abs(e.y-c)<y+e.radio))return{x:s,y:c,rx:v,ry:y,escala:g,opacidad:_}}function ko(e,t){let n=e.ownerDocument,r=n.createElement(`div`);r.className=`rotulosLago`,r.hidden=!0,e.prepend(r);let i=new De,a=new De,o,s,c,l=t.area,u=NaN,d=!0,f=[];n.fonts?.ready.then(()=>{d=!0});function p(p,m,h,g=Do){if(!m.size&&s&&(s=o=void 0,f=[],r.replaceChildren()),!h||!m.size||e.hidden){r.hidden||=!0;return}let _=o!==p||s!==m;if(!_&&!d&&!r.hidden&&c===g&&l===t.area&&i.equals(t.cam.matrixWorld)&&a.equals(t.cam.projectionMatrix))return;if(i.copy(t.cam.matrixWorld),a.copy(t.cam.projectionMatrix),l=t.area,c=g,r.hidden&&=!1,_){o=p,s=m;let e=wo(p,m),t=e.length!==f.length||e.some((e,t)=>e.nombre!==f[t].lago.nombre);f=e.map((e,r)=>{if(!t)return{...f[r],lago:e};let i=n.createElement(`span`);return i.textContent=e.nombre,{lago:e,el:i,ancho:0,alto:0,agua:{ancho:0,alto:0}}}),t&&(r.replaceChildren(...f.map(e=>e.el)),d=!0)}if(d){for(let e of f)e.ancho=e.el.offsetWidth,e.alto=e.el.offsetHeight;d=!1}let v=[];for(let e of f){(_||u!==t.yaw)&&(e.agua=Eo(e.lago,t.yaw));let n=Oo(t,e.lago,e.ancho,e.alto,g,v,e.agua);e.el.style.opacity=String(n?.opacidad??0),n&&(v.push(n),e.el.style.transform=`translate3d(${n.x}px,${n.y}px,0) translate(-50%,-50%) scale(${n.escala})`)}u=t.yaw}return{actualizar:p}}function Ao(e,t){if(e.fin||t.completo&&!t.pedido)return null;let n=t.posibles.length>0,r=t.pedido&&e.board.cells.size-t.pedido.desde+1>=6;if(!n&&(e.restantes===1||r))return null;for(let r of e.abiertos){let i=ut(r).map(t=>e.board.get(t)),a=i.map(e=>wt(e?.def));for(let o=0;o<6;o++){let s=i[o],l=i[(o+1)%6];if(!s||!l)continue;let u=t.trio.findIndex(e=>e===a[o]);if(u<0)continue;let d=t.trio[(u+1)%3],f=t.trio[(u+2)%3],p=a[(o+1)%6],m=p===d?f:p===f?d:void 0;if(!m)continue;let h={pieza:m,celda:r,vecinas:[s.cell,l.cell]};if(n){if(!t.posibles.includes(m))continue;let n=e.patron(m),i=g(n);for(let a=0;a<i;a++){let s=i===1?void 0:(ye(n)+a)%i,c=e.calcular(r,m,s);if(c&&!e.bloqueada(c)&&(t.pedido?c.pedidos.some(e=>e.ruta===t.r):c.estrenos.includes(t.indice)&&c.vertices&1<<o))return{...h,completa:!0,rumbo:s}}}else if((m!==`soto`||e.admitePlaza(r))&&(m!==`faro`||a.includes(`lago`))&&!(m===`linde`&&[...Bt(e.board,r).values()].includes(-1))){if(!e.actualizada)return{...h,completa:!1};for(let n of Le(m,e.estricto,e.reparto>=3))for(let r=0;r<g(n);r++){let{caminos:s,cortes:l}=c(m,n,ae(n)?r:-1,i,e.estricto,e.board);if(!l&&(t.pedido||$t(m,a,e.logros,{vecinos:i,caminos:s,cortes:l},e.cuencas).vertices&1<<o))return{...h,completa:!1}}}}}return null}function jo(e,t){return e.actualizada&&!t.pedido&&(t.indice===1||t.indice===2)}function Mo(e,t){return(e===`pueblo`||e===`termas`?`Faltan `:`Falta `)+V[e]+(t&&e===`pueblo`?` con calle`:``)}function No(e,t){let n=new Set(e.abiertos.map(H)),r=jo(e,t);for(let i of e.board.cells.values()){let e=wt(i.def),a=t.trio.findIndex(t=>t===e);if(a<0)continue;let o=ut(i.cell).map(e=>n.has(H(e)));if(o.some((t,n)=>t&&o[(n+1)%6]&&(!r||e!==`pueblo`||re(i,n)===`camino`||re(i,(n+1)%6)===`camino`)))return a}return-1}function Po(e,t){return!t||t.impedida?!1:e.pedido?t.pedidos.some(t=>t.ruta===e.r):t.estrenos.includes(e.indice)}function Fo(e,t,n,r){if(t.completo&&!t.pedido)return{presentes:[!0,!0,!0],estado:`hecho`};if(Po(t,r))return{presentes:[!0,!0,!0],estado:`previa`};if(n){let e=n.pieza,r=t.trio,i=r.lastIndexOf(e);return{presentes:r.map((e,t)=>t!==i),falta:e,estado:n.completa?`ahora`:`espera`}}let i=No(e,t);return{presentes:t.trio.map((e,t)=>t===i),estado:`armar`}}var Io=new WeakMap;function Lo(e){return!e.reto||e.fin?!1:(Io.has(e.board)||Io.set(e.board,{cierre:Rt(e,[e.reto],!0)}),!!Io.get(e.board)?.cierre)}function Ro(e){if(!e.reto||e.fin)return;Lo(e);let t=Io.get(e.board);return t.cierre?t.cierre:(e.reto.meta>1&&!(`avance`in t)&&(t.avance=Rt(e,[e.reto])),t.avance)}function zo(e,t){let n=e.board.cells.size;return Math.min(e.restantes,k(t,n))}var Bo=e=>e===1?`Último turno`:e+` turnos`,Vo=(e,t)=>t.pedido?Math.min(e.restantes,6-e.board.cells.size+t.pedido.desde):0;function Ho(e,t,{falta:n,estado:r,presentes:i}){if(t.espera)return`Seguí ampliando `+t.nombre+` para conseguir `+V[t.espera.pieza]+`.`;if(r===`previa`)return`Listo para colocar`;if(n)return r===`espera`&&e.mano.includes(n)?`Otra variante de `+V[n]:Mo(n,jo(e,t));let a=t.trio.filter((e,t)=>!i[t]).map(e=>V[e]);return a.length===2?a[0]===a[1]?`Faltan 2 fichas de `+a[0]:`Faltan `+a.join(` y `):a.join(` · `)}function Uo(e,t){let n=e.reto;if(n&&et(n.tipo))return t.r===0&&!t.posibles.length?n:void 0;if(!(e.reparto!==4||!n||t.r!==1||t.completo||t.pedido||t.posibles.length||!t.trio.some(e=>e===`soto`)||e.mano.includes(`soto`))&&[`bosque`,`monte`,`lago`,`desembocadura`,`agua`,`fusion`].includes(n.tipo))return n}function Wo(e){let t=e.partida,n=[];if(t.fin)return n;for(let r of e.metas){if(r.completo&&!r.pedido)continue;if(r.inicioPueblo){let{valor:e,meta:t,texto:i}=r.inicioPueblo;n.push({id:r.r,nombre:r.titulo,detalle:i,fichas:[`pueblo`],ruta:r.nombre+` · Casas `+e+`/`+t,listo:!1,puede:!1});continue}let i=Ao(t,r),a=Fo(t,r,i,e.previa),{estado:o}=a,s=t.crecimiento&&z(t.crecimiento,r.r,t.cuencas),c=s?V[s.pieza]+` `+(s.valor>=s.meta?`en espera`:s.valor+`/`+s.meta):r.progreso+`/3`;n.push({id:r.r,nombre:r.titulo,detalle:Ho(t,r,a),fichas:r.trio,calles:jo(t,r),ruta:r.pedido?`Pedido · `+Bo(Vo(t,r)):t.clasico?`Trío`:r.nombre+` · `+c,listo:o===`previa`,puede:o===`ahora`,pista:!e.editando&&o===`ahora`&&i?i:void 0})}let r=t.reto;if(r){let i=!!e.previa?.reto,a=!i&&Lo(t),o=!i&&!e.editando?Ro(t):void 0;n.push({id:3,nombre:r.titulo,ruta:`Reto · `+Bo(zo(t,r)),fichas:r.fichas,detalle:i?`Listo para colocar`:(r.meta>1?r.cantidad+`/`+r.meta+` · `:``)+r.texto,listo:i,puede:a,pista:o?{pieza:o.pieza,celda:o.celda,giroDeReto:o.giro,completa:!0,vecinas:[]}:void 0})}let i=e.metas.some(e=>Uo(t,e)),a=e=>(e.listo?0:e.puede?2:4)+Number(!i||e.id!==3);return n.sort((e,t)=>a(e)-a(t))}function Go(e,t,n=!1,r=!1){return`<span class="maqueta" aria-hidden="true">`+t.map(t=>e(t,n&&t===`pueblo`,r)).join(``)+`</span>`}var Ko=`<span class="tilde">`+W(`check`)+`</span>`;function qo(e,t){if(!(!e.recorridosActivos||e.board.cells.size<Vt[t].desde||e.distancias[t].completo))for(let n of e.mano){if(t===`rio`?![`bosque`,`turbal`,`lago`].includes(n):![`pueblo`,`pradera`,`monte`].includes(n))continue;let r=g(e.patron(n));for(let i of e.abiertos)for(let a=0;a<r;a++){let o=r===1?void 0:a,s=e.calcular(i,n,o)?.distancias.find(e=>e.tipo===t);if(s)return{celda:i,pieza:n,rumbo:o,completa:!0,vecinas:s.celdas.filter(e=>e.q!==i.q||e.r!==i.r)}}}}function Jo(e,t){let n=e.partida;if(!n.recorridosActivos||e.editando)return``;let r=Ot.flatMap((r,i)=>{let a=Vt[r];if(n.board.cells.size<a.desde||n.distancias[r].completo)return[];let o=n.distancias[r],s=Ft.length+Ye.length+i,c=e.previa?.distancias.some(e=>e.tipo===r),l=!c&&qo(n,r);l&&t.set(s,l);let u=c?`Listo para colocar`:l?`Podés completarlo`:o.cantidad===5?`Falta el otro caserío`:(r===`rio`?`Desde el lago`:`Desde el caserío`)+` · `+o.cantidad+`/5`,d=c?Ko:l?`<button class="atajo" data-tramo="`+s+`" aria-label="Probar el cierre de `+a.titulo+`">Probar</button>`:o.celdas.length?`<button class="atajo avance" data-zona="`+s+`" aria-label="Ubicar el tramo de `+a.titulo+`">`+W(`fit`)+` Ver</button>`:``;return[`<section class="recorridoLargo ${r}">
      <div>${Go(e.imagen,a.fichas,r===`camino`,r===`rio`)}
        <span class="textoMeta"><small>+${a.puntos} pts</small><b>${a.titulo}</b></span>${d}</div>
      <span>${a.texto}</span>
      <details data-ejemplo="${i}"><summary>Ver ejemplo</summary>
        <canvas aria-label="${a.texto}" role="img"></canvas><small>${a.lugar}</small></details>
      <div class="avanceTramos"><progress aria-label="${a.titulo}" max="5" value="${c?5:o.cantidad}"></progress>
        <small>${u}</small></div></section>`]});return r.length?`<div class="tituloZonas">Recorridos · Sin límite de turnos</div>`+r.join(``):``}function Yo(e,t,n,r){let i=t.partida,a=i.objetivosGanados,o=e=>`<div class="sinMetas">`+Go(t.imagen,[`bosque`,`monte`,`lago`])+`<b>`+e+`</b></div>`;if(e.innerHTML=i.fin?``:`<div class="estadoObjetivos" role="group" aria-label="Estado de los objetivos"><button aria-pressed="`+!n+`">Por hacer</button><button aria-pressed="`+n+`">Cumplidos (`+a.length+`)</button></div>`,e.querySelectorAll(`.estadoObjetivos button`).forEach((e,t)=>{e.onclick=()=>{!!t!==n&&r.cambiar(!!t)}}),n){if(!a.length)return e.insertAdjacentHTML(`beforeend`,o(`Todavía no completaste objetivos.`));let n=document.createElement(`button`);n.className=`anteriores`,n.textContent=`Ver anteriores`,e.append(n);let r=0;function i(){let e=a.slice(r,r+12);n.insertAdjacentHTML(`beforebegin`,e.map(e=>`<div class="cumplido">`+Go(t.imagen,e.fichas)+`<span class="textoMeta"><small>`+e.grupo+` · Turno `+e.turno+`</small><b>`+e.titulo+`</b></span>`+Ko+`</div>`).join(``)),r+=e.length,r===a.length&&n.remove()}n.onclick=i,i();return}let s=Wo(t),c=[`Extendé el bosque`,`Sumá cerros`,`Conectá casas`,`Extendé el lago`,`Casas en dos orillas`],l=(i.trazado?Ft:Tt).flatMap((e,n)=>{let r=i.regiones[n];return!r.inicio||r.cantidad>=e.meta||i.clasico||t.editando?[]:[`<button class="verZona" data-zona="`+n+`" aria-label="Ubicar `+e.titulo+` `+r.cantidad+` de `+e.meta+`. `+e.texto+`">`+Go(t.imagen,[e.tipo])+`<b>`+c[n]+`</b><span>`+r.cantidad+`/`+e.meta+`</span>`+W(`fit`)+`</button>`]}),u=i.infinito&&!t.editando?Ye.flatMap((e,n)=>{let r=Mt(i.board,e).length;if(r<3)return[];let a=Wt(e,r);return[`<button class="verZona" data-zona="`+(Ft.length+n)+`" aria-label="Ubicar `+a.titulo+`, `+r+` de `+a.meta+`">`+Go(t.imagen,[ht(e)])+`<b>`+a.titulo+`</b><span>`+r+`/`+a.meta+`</span>`+W(`fit`)+`</button>`]}):[],d=s.map(e=>{let n=e.listo?`lista`:e.puede?`posible`:``,r=e.pista?`<button class="atajo`+(e.puede?``:` avance`)+`" data-probar="`+e.id+`" aria-label="Probar `+V[e.pista.pieza]+` para `+e.nombre+`">Probar</button>`:``,a=e.ruta+(e.puede?` <em>Ahora</em>`:``);return`<div class="porHacer `+n+`"><button class="verMeta" data-objetivo="`+e.id+`">`+Go(t.imagen,e.fichas,e.calles,e.id===3&&!!i.reto&&et(i.reto.tipo))+`<span class="textoMeta"><small>`+a+`</small><b>`+e.nombre+`</b><span>`+e.detalle+`</span></span>`+(e.listo?Ko:``)+`</button>`+r+`</div>`}).join(``),f=new Map,p=Jo(t,f);e.insertAdjacentHTML(`beforeend`,(d||(p?``:o(`¡Completaste todos los objetivos actuales!`)))+p+(u.length?`<div class="tituloZonas">Paisajes en crecimiento</div>`+u.join(``):``)+(l.length?`<div class="tituloZonas">Regiones · +50 pts</div>`+l.join(``):``));for(let t of e.querySelectorAll(`[data-objetivo]`))t.onclick=()=>r.elegir(Number(t.dataset.objetivo));for(let t of e.querySelectorAll(`[data-probar]`)){let e=s.find(e=>e.id===Number(t.dataset.probar));t.onclick=()=>r.probar(e.id,e.pista)}for(let n of e.querySelectorAll(`[data-ejemplo]`))n.ontoggle=()=>{n.open&&(zn(n.querySelector(`canvas`),Ot[Number(n.dataset.ejemplo)],t.zona),n.ontoggle=null)};for(let t of e.querySelectorAll(`[data-tramo]`)){let e=Number(t.dataset.tramo);t.onclick=()=>r.probar(e,f.get(e))}for(let t of e.querySelectorAll(`[data-zona]`))t.onclick=()=>r.ubicar(Number(t.dataset.zona))}function Xo(e,t,n){let r=0;function i(){window.clearTimeout(r),e.replaceChildren()}function a(t){i(),e.classList.remove(`abajo`);let a=document.createElement(`button`);a.className=`siguiente reto`,a.innerHTML=`<span><small>Nuevo reto</small><strong>`+t.texto+`</strong></span>`,a.onclick=()=>n(3),e.append(a),a.onfocus=a.onpointerdown=()=>window.clearTimeout(r),a.onblur=a.onpointercancel=()=>{r=window.setTimeout(i,1800)},r=window.setTimeout(i,3600)}function o(o,s,c){i();let{nombres:l,siguiente:u,etiqueta:d}=o,f=l.length<=2?l.join(` y `):l[0]+` y `+(l.length-1)+` más`;e.classList.toggle(`abajo`,c),e.innerHTML=`<div class="ganado">
      <span class="medalla">${W(`check`)}</span>
      <span><small>${d}</small><strong>${f}</strong></span>
      <span class="premio">${s}</span></div>`;function p(){if(o.reto)return a(o.reto);if(!u)return i();let s=o.nuevo?u.pedido?`Nuevo pedido`:`Nuevo objetivo`:`Siguiente objetivo`,c=document.createElement(`button`);c.className=`siguiente`,c.setAttribute(`aria-label`,[s,u.titulo,...u.trio.map(e=>V[e])].join(` · `)),c.innerHTML=`<span><small>${s}</small><strong>${u.titulo}</strong></span>
        <span class="miniaturas" aria-hidden="true">${u.trio.map(e=>t(e)).join(``)}</span>`,c.onclick=()=>n(u.r),e.replaceChildren(c),c.onfocus=c.onpointerdown=()=>window.clearTimeout(r),c.onblur=c.onpointercancel=c.onpointerup=()=>{window.clearTimeout(r),c.matches(`:focus-visible`)||(r=window.setTimeout(i,2e3))},r=window.setTimeout(i,4500)}r=window.setTimeout(p,u?2350:3200)}return{mostrar:o,cerrar:i,presentar:a}}function Zo(e,t,n,r,i){let{estrenos:a,pedidos:o,cumplidos:s,hitos:c,distancias:l}=t;if(!l.length&&!c.length&&!a.length&&!o.length&&!s.length&&!(t.reto&&i))return null;let u=[...l.map(e=>Vt[e.tipo].titulo),...c.map(e=>e.titulo),...a.map(e=>Re[e].titulo),...o.map(e=>e.titulo),...s.map(e=>Ft[e].titulo),...t.reto&&i?[i.titulo]:[]],d=l.length?l.flatMap(e=>e.celdas):[n];if(l.length)l.some(e=>e.tipo===`camino`)&&wt(e.board.get(n)?.def)===`pueblo`&&!d.some(e=>e.q===n.q&&e.r===n.r)&&ut(n).some(e=>d.some(t=>t.q===e.q&&t.r===e.r))&&d.push(n);else if(t.reto&&t.recorrido)for(let e of t.recorrido)(e.q!==n.q||e.r!==n.r)&&d.push(e);else if(a.length||o.length){let r=ut(n),i=t=>t.map(t=>wt(e.board.get(t)?.def)).sort().join(`/`),s=o.length?[...o[0].trio].sort().join(`/`):``,c=0;for(let e=0;e<6;e++){let o=[r[e],r[(e+1)%6]],l=t.vertices&1<<e?t.esquinas[c++]:-1;if(a.length?l===a[0]:i([n,...o])===s){d.push(...o);break}}}else{let r=c.length?Mt(e.board,c[0].zona):s.length?Ze(e.board,e.regiones[s[0]].inicio):xt(e.board,n,t);for(let e of r)(e.q!==n.q||e.r!==n.r)&&d.push(e)}let f=[...a.map(e=>e%3),...o.map(e=>e.ruta)],p=e.fin?void 0:f.map(e=>r[e]).find(e=>e&&(e.pedido||!e.completo)),m=!e.fin&&e.clasico?r.find(e=>!e.completo):void 0,h=!e.fin&&t.reto?e.reto:void 0;return{nombres:u,celdas:d,etiqueta:l.length?`¡Recorrido completo!`:a.length?`¡Objetivo cumplido!`:o.length?`¡Pedido entregado!`:c.length?He[c[0].zona]+` · `+d.length+` fichas`:s.length?`¡Región completa!`:`¡Reto cumplido!`,siguiente:p??m,reto:p?void 0:h,nuevo:!!(p||h)}}function Qo(e,t){if(e.cortes)return t||(e.cortes===1?`1 corte`:e.cortes+` cortes`);if(e.extra){let n=`+`+e.extra+(e.extra===1?` turno`:` turnos`);return t?t+` · `+n:n}return t}function $o(e,t,n){return n?e?`conservar`:`confirmar`:e&&!t?`sin marca`:`probar`}function es(e,t){return t.timeStamp-e.timeStamp<320&&Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)<26}var ts=[`Volcán`,`Agujas`,`Dos cumbres`,`Glaciar`,`Filo`,`Pirámide`];function ns(e,t,n,r){let i=wt(e.def),a=M(e.def);if(i===`bosque`)return Kn(e,t).replace(/^Bosque (?:de )?/,``).replace(/^./,e=>e.toUpperCase());if(vt(e)===`deshielo`&&r===void 0)return`Deshielo`;if(i===`monte`)return r===void 0?ar(e,t):ts[r];if(i===`pueblo`)return h(n.filter(t=>H(t.cell)===H(e.cell)));if(i===`lago`)return(ut(e.cell).some(e=>t.get(e)?.def.kind===`linde`)?Zn:Tn)[a];if(i===`turbal`)return[`Pozas`,`Hilos`,`Laguna`][a];if(vt(e)===`ribera`)return Ae[a];if(vt(e)===`empalme`)return`Empalme rural`;if(i===`pradera`)return[`Pasto bajo`,`Coirones`,`Mallín en flor`,`Vega de lupinos`][a];if(i===`soto`)return Ce[a];if(i===`linde`)return Rn[a];if(Ut(i))return a?Xn[i][a]:V[i];if(jt(i)){let t=n.find(t=>H(t.cell)===H(e.cell)&&!t.ala);if(t)return F(t)}return V[i]}function rs(e,t){let n=wt(e.def);if(jt(n)){let{salidas:n,centro:r}=Bn(e,t),i=n.filter(Boolean).length;return i?i>2?`Cruce`:r===`adoquines`?`Adoquines`:i===2?`Calle`:`Acceso`:``}let r=ut(e.cell).filter(e=>t.get(e)?.def.kind===n).length;return r?n===`monte`?`Cordillera`:n===`lago`?r>1?`Cuenca`:`Canal`:n===`bosque`?`Arboleda`:``:``}var is=e=>jt(e)||Ut(e)||e===`soto`||e===`linde`;function as(e,t){return t===`lago`||t===`turbal`||t===`pradera`||e===`pradera`||e===`monte`||t===`bosque`||t===`monte`||jt(t)?!0:is(t)&&(is(e)||e===`lago`)}function os(e){let{clasico:t,logros:n,mano:r,abiertos:i,paisajes:a}=e,o=i.map(t=>({c:t,lados:ut(t).map(t=>wt(e.board.get(t)?.def))}));return cn.map((i,s)=>{let c=t?s:Ge(n,s),l=t?[s]:dt(s),u=l.filter(e=>n[e]).length,d=u===l.length,f=e.pedidos.find(e=>e.ruta===s),p=t=>r.filter(n=>{if(d&&!f)return!1;let r=f?.trio??a[t].trio;if(!r.some(e=>e===n))return!1;let i=g(e.patron(n));return o.some(({c:a,lados:o})=>{if(!st(r,n,o))return!1;for(let r=0;r<i;r++){let o=e.calcular(a,n,i===1?void 0:r);if(o&&!e.bloqueada(o)&&(f?o.pedidos.includes(f):o.estrenos.includes(t)))return!0}return!1})}),m=p(c);if(e.crecimiento&&!f&&!d&&!m.length)for(let e of l){if(e===c||n[e])continue;let t=p(e);if(t.length){c=e,m=t;break}}let h=f&&(e.restantes<=1||e.board.cells.size-f.desde+1>=6),_=e.estricto&&h&&!m.length?void 0:f,v=_??a[c],y=_||e.crecimiento?null:a[c].abre,b=e.cuencas&&e.crecimiento&&!_&&!d?z(e.crecimiento,s):void 0,x=b&&v.trio.some(e=>e===b.pieza)?b:void 0,S=c===1&&!_&&!d?e.faltanCasas:0,C=S?{valor:5-S,meta:5,texto:S===1?`Falta una ficha de Casas.`:`Faltan `+S+` fichas de Casas.`}:void 0,w=C?`Primeras casas`:v.titulo;return{nombre:i,r:s,indice:c,espera:x,inicioPueblo:C,titulo:w,trio:v.trio,abre:y,pasos:l,progreso:u,completo:d,posibles:m,pedido:_}})}var ss=new Intl.ListFormat(`es-AR`,{type:`disjunction`});function cs(t,n){if(!t.crecimiento)return``;let r=e(n);if(r===1&&t.faltanCasas){let e=5-t.faltanCasas+1;return n===`pueblo`?`Casas · `+e+`/5`:``}let i=z(t.crecimiento,r,t.cuencas);return i&&i.valor<i.meta?V[i.pieza]+` · `+(i.valor+1)+`/`+i.meta:``}function ls(e,t){let n=e.crecimiento;if(!n)return``;if(t===1&&e.faltanCasas){let t=5-e.faltanCasas;return`<div class="crecimientoRuta">
      <div><b>Fichas de Casas</b><strong>${t}/5</strong></div>
      <progress aria-label="Fichas de Casas" max="5" value="${t}"></progress>
      <small>Cuentan las que tienen calle y las que no. Podés repartirlas por el mapa.</small></div>`}let r=t===1?e.faltanParaOtraPlaza:0,i=r?`<small>Para otra Plaza, sumá `+(r===1?`una ficha`:r+` fichas`)+` de Casas.</small>`:``,a=z(n,t,e.cuencas);if(!a)return`<div class="crecimientoRuta completa">✓ `+Me[t].filter(e=>n.abiertas.includes(e)).map(e=>V[e]).join(` y `)+` disponibles`+i+`</div>`;let{pieza:o,meta:s,valor:c}=a,l=e=>n.abiertas.includes(e)||!Re.some(t=>t.abre===e),u=Me[t].filter(l),d=dt(t).filter(t=>Re[t].abre&&!e.logros[t]&&Re[t].trio.every(l)),f=d.length?` +3 por `+ss.format(d.map(e=>Re[e].titulo))+`.`:``,p=(e.cuencas?8:3)-(e.board.cells.size-n.ultimo),m=o===`mercado`?e.faltanParaMercado:0,h=m?`Sumá `+(m===1?`una ficha más`:m+` fichas más`)+` de Casas para abrir el Mercado.`:``,g=c<s?`+1 por ficha de `+ss.format(u.map(e=>V[e]))+`.`+f+(m?` `+h:``):m?h:p>1?`Puede aparecer en `+p+` turnos.`:o===`faro`?`Puede aparecer cuando haya costa libre.`:`Puede aparecer en la próxima mano.`;return`<div class="crecimientoRuta">
    <div><b>Próxima ficha · ${V[o]}</b><strong>${c>=s&&!m?`✓`:Math.min(c,s)+`/`+s}</strong></div>
    <progress aria-label="Avance hacia ${V[o]}" max="${s}" value="${Math.min(c,s)}"></progress>
    <small>${g}</small>${i}</div>`}function us(e,t){let{completo:n,posibles:r,pasos:i,pedido:a,indice:o}=e;if(e.inicioPueblo)return`Si querés preparar el pueblo, dejá que dos calles apunten al mismo hueco.`;if(e.espera)return`Seguí ampliando `+e.nombre+` para conseguir `+V[e.espera.pieza]+`.`;if(n&&!a)return i.length===1?`Trío completado`:`Ruta completa`;let s=r.length?`Podés completarlo con `+r.map(e=>V[e]).join(` o `):`Juntá las tres fichas en una esquina`;if(!t)return s;let c=!a&&o===1?`Las dos calles de Casas deben llegar a la Plaza. Cerrá sin cortes.`:!a&&o===2?`La calle de Casas debe llegar al Muelle. Cerrá sin cortes.`:`Cerrá sin cortar caminos ni arroyos.`;return s+`. `+c}function ds(e,t,n){let r=e=>document.getElementById(e),i=r(`objetivos`),a=r(`recetas`),o=r(`ampliado`),s,c,l=[],u=!1,d,f,p=!1,m=0;function h(e=!1){clearTimeout(m),f?.setAttribute(`aria-expanded`,`false`),e&&f?.focus({preventScroll:!0}),o.hidden=!0,f=void 0,p=!1}function g(i,a,c){if(clearTimeout(m),f===i){p=c;return}f?.setAttribute(`aria-expanded`,`false`),f=i,p=c;let{nombre:l,titulo:u,trio:d,abre:g,completo:_,posibles:v,progreso:y,pasos:b,r:x,pedido:S}=a,C=b.length===1;i.setAttribute(`aria-expanded`,`true`);let w=C?[]:it(x).filter(e=>s.regiones[e].inicio),T=s.trazado?Ft:Tt,E=r(`viajesTrio`);E.replaceChildren(...w.map(t=>{let r=T[t],i=s.regiones[t].cantidad,a=document.createElement(`button`);return a.className=`verRegion`,a.innerHTML=e(r.tipo)+`<span><b>`+r.titulo+` · `+i+`/`+r.meta+(i===r.meta?` ✓`:``)+`</b><small>`+r.texto+`</small></span>`+W(`fit`),a.setAttribute(`aria-label`,`Ver en el mapa · `+r.titulo+` · `+i+` de `+r.meta+`. `+r.texto),a.onclick=()=>{h(),n(t)},a})),E.insertAdjacentHTML(`afterbegin`,ls(s,x)),o.classList.toggle(`conRegiones`,w.length>0);let D=_&&!S&&w.length>0;r(`fichasTrio`).hidden=D,r(`pistaTrio`).hidden=D,r(`nombreTrio`).textContent=D?l:u;let O=a.inicioPueblo?[`pueblo`]:d;if(r(`fichasTrio`).innerHTML=O.map(t=>`<div>`+e(t)+`<b>`+V[t]+`</b></div>`).join(W(`plus`)),r(`pistaTrio`).textContent=us(a,s.actualizada),r(`pistaTrio`).classList.toggle(`posible`,v.length>0),a.inicioPueblo)r(`progresoTrio`).textContent=l,r(`premioTrio`).textContent=a.inicioPueblo.texto;else if(S){let e=s,t=Math.min(e.restantes,6-e.board.cells.size+S.desde);r(`progresoTrio`).textContent=`Pedido · `+(t===1?`Último turno`:t+` turnos`),r(`premioTrio`).textContent=`+45 pts · ✓ Sello de `+l}else{r(`progresoTrio`).textContent=D?`✓ 3 tríos`:C?`Clásico`:l+` · `+y+` de `+b.length;let e=s.actualizada?1:2,t=s.infinito?`+50 pts`:`+`+e+(e===1?` turno`:` turnos`),n=g?`Abre `+V[g]:`Sello de `+l,i=!C&&(!s.crecimiento||y===b.length-1);r(`premioTrio`).textContent=D?`+50 por región`:_?`✓ `+(C?u:`Sello de `+l):(i?n+` · `:``)+t}r(`verRuta`).textContent=C?`Ver tríos`:`Ver ruta`,r(`verRuta`).onclick=()=>{h(!0),t(x)},o.hidden=!1,o.scrollTop=0}function _(n,r,_,v=!1){if(h(),i.hidden=v||!_,!_||c===n.board&&r===d&&v===u)return;let y=n.trazado?Ft:Tt;if(s=n,c=n.board,d=r,l=os(n),u=v,v){a.replaceChildren();return}let b=l.map(r=>{let{nombre:i,titulo:a,trio:s,posibles:c,progreso:l,pasos:u,r:d,pedido:_}=r,v=r.completo&&!_,b=document.createElement(`button`);b.classList.toggle(`hecho`,v),b.classList.toggle(`posible`,c.length>0);let x=_?Math.min(n.restantes,6-n.board.cells.size+_.desde):0;_&&(b.classList.add(`pedido`),x<=2&&b.classList.add(`ultimo`));let S=v?`Completado`:c.length?`Disponible este turno`:`Ampliar`,C=s.map(e=>V[e]).join(` + `),w=_?`Sello de `+i+` ganado · `+x+(x===1?` turno`:` turnos`):i+` · `+l+` de `+u.length;b.setAttribute(`aria-label`,[(_?`Pedido · `:``)+a,C,w,S].join(` · `)),b.setAttribute(`aria-expanded`,`false`),b.setAttribute(`aria-controls`,o.id);let T=n.clasico?``:`<em>`+u.map(e=>`<i class="`+(n.logros[e]?`ganado`:``)+`"></i>`).join(``)+`</em>`,E=`<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`,D=v?W(`check`):c.length?W(`star`):E,O=Uo(n,r);if(O){let r=zo(n,O),i=et(O.tipo),a=et(O.tipo)?Yt[O.tipo].turnos:5;b.classList.remove(`hecho`),i&&b.classList.add(`cuenca`);let o=Lo(n),s=O.meta>1?`<strong>`+O.cantidad+`/`+O.meta+`</strong>`:``,c=O.tipo===`agua`?`Enlaces de agua`:O.titulo;return b.classList.add(`regional`,`pedido`,`retoPaisaje`),b.classList.toggle(`posible`,o),b.classList.toggle(`ultimo`,r<=2),b.removeAttribute(`aria-expanded`),b.removeAttribute(`aria-controls`),b.setAttribute(`aria-haspopup`,`dialog`),b.title=O.texto,b.setAttribute(`aria-label`,`Reto · `+O.texto+` · `+r+(r===1?` turno`:` turnos`)+(o?` · Disponible este turno`:``)),b.innerHTML=`<b><span class="nombrePedido">`+c+`</span>`+(o?W(`star`):E)+`</b><span>`+O.fichas.map(t=>e(t,!1,i)).join(``)+s+`</span><em aria-hidden="true">`+Array.from({length:a},(e,t)=>`<i class="`+(t<r?`ganado`:``)+`"></i>`).join(``)+`</em>`,b.onpointerenter=()=>{p||h()},b.onclick=()=>{h(),t(3)},b}let k=r.inicioPueblo?{...r.inicioPueblo,pieza:`pueblo`}:r.espera;if(k){let{valor:t,meta:n,pieza:r}=k,a=t>=n?`En espera`:t+`/`+n;b.classList.add(`enCurso`),b.innerHTML=`<b>`+i+`<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></b><span>`+e(r)+`<strong>`+a+`</strong></span><progress max="`+n+`" value="`+Math.min(t,n)+`"></progress>`,b.setAttribute(`aria-label`,i+` · Avance hacia `+V[r]+` · `+a+` · Ver ruta`)}let A=(n.clasico?[]:it(d).filter(e=>n.regiones[e].inicio)).find(e=>n.regiones[e].cantidad<y[e].meta);if(v&&A!==void 0){let t=y[A];b.classList.add(`regional`);let r=n.regiones[A].cantidad,a=`<em>`+Array.from({length:t.meta},(e,t)=>`<i class="`+(t<r?`ganado`:``)+`"></i>`).join(``)+`</em>`;b.innerHTML=`<b>`+t.titulo+`<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></b><span>`+e(t.tipo)+`<strong>`+r+`/`+t.meta+`</strong></span>`+a,b.setAttribute(`aria-label`,i+` · `+t.titulo+` · `+n.regiones[A].cantidad+` de `+t.meta+` · Ver regiones`)}else if(!k){let t=_?`<span class="nombrePedido">`+a+`</span>`:a,n=_?`<em aria-hidden="true">`+Array.from({length:6},(e,t)=>`<i class="`+(t<x?`ganado`:``)+`"></i>`).join(``)+`</em>`:T;b.innerHTML=`<b>`+t+D+`</b><span>`+s.map(t=>e(t)).join(``)+`</span>`+n}return b.onpointerenter=e=>{e.pointerType!==`mouse`||e.buttons||p||(clearTimeout(m),m=window.setTimeout(()=>g(b,r,!1),f?45:115))},b.onclick=()=>{f===b&&p?h():g(b,r,!0)},b});a.replaceChildren(...b)}return r(`cerrarTrio`).innerHTML=W(`close`),r(`cerrarTrio`).onclick=()=>h(!0),i.onpointerenter=()=>clearTimeout(m),i.onpointerleave=()=>{clearTimeout(m),!p&&f&&(m=window.setTimeout(()=>h(),95))},window.addEventListener(`pointerdown`,e=>{i.contains(e.target)||(p&&e.target===r(`game`)&&e.stopPropagation(),h())},!0),document.addEventListener(`focusin`,e=>{i.contains(e.target)||h()}),window.addEventListener(`blur`,()=>h()),{actualizar:_,cerrar:h,get metas(){return l},get abierto(){return!!f}}}var fs=[{lugar:`Lácar`,tipo:`trios`,meta:2,texto:`Tríos distintos`,icono:`lago`},{lugar:`Lolog`,tipo:`servicios`,meta:4,texto:`Casas conectadas`,icono:`pueblo`},{lugar:`Quila Quina`,tipo:`regiones`,meta:2,texto:`Regiones completas`,icono:`bosque`},{lugar:`Meliquina`,tipo:`puentes`,meta:1,texto:`Enlaces dobles`,icono:`linde`},{lugar:`Traful`,tipo:`sellos`,meta:2,texto:`Sellos`,icono:`monte`},{lugar:`La Angostura`,tipo:`pedidos`,meta:7,texto:`Pedidos entregados`,icono:`mercado`},{lugar:`Bariloche`,tipo:`estrellas`,meta:5,texto:`Estrellas`,icono:`hosteria`}];function ps(e){let t=fs[(e-1)%fs.length],n=Math.floor((e-1)/fs.length);return{...t,meta:t.meta+Math.ceil(t.meta*Math.min(n,4)/3)}}var ms=e=>e>0?`+`+e:e<0?`−`+Math.abs(e):`0`;function hs({tipo:e,valor:t,meta:n}){let r=n-t,[i,a,o]={trios:[`Armá`,`trío distinto`,`tríos distintos`],servicios:[`Conectá`,`casa`,`casas`],regiones:[`Completá`,`región`,`regiones`],puentes:[`Hacé`,`enlace doble`,`enlaces dobles`],sellos:[`Obtené`,`sello`,`sellos`],pedidos:[`Entregá`,`pedido`,`pedidos`],estrellas:[`Ganá`,`estrella`,`estrellas`]}[e];return i+` `+r+` `+(r===1?a:o)}function gs(e,t,n){let{nivel:r,lugar:i,valor:a,texto:o,meta:s,completa:c,icono:l,repeticion:u}=e,d=u?`Práctica`:`Nivel `+r,f=c?`✓ Meta cumplida`:hs(e),p=u?`No suma a la campaña.`:c&&!n?`Terminá el mapa para avanzar.`:``;return`<div class="avanceMapa${c?` ganado`:``}">
    <span aria-hidden="true">${t(l)}</span>
    <div><b>${d} · ${i}</b>
      <span>${f}<strong>${a}/${s}</strong></span>
      <progress value="${a}" max="${s}" aria-label="${o}" aria-valuetext="${a} de ${s}">${a}/${s}</progress>
      ${p?`<small>`+p+`</small>`:``}
    </div></div>`}function _s(e){let{historial:t,repeticion:n}=e,r=t.at(-1)?.despues.nivel??1,i=n?r:e.nivel,a=fs.map((e,t)=>{let n=t+1+fs.length*Math.floor((i-1)/fs.length),a=n<r,o=a?`cumplida`:n===r?`actual`:`pendiente`;return`<li class="${o}" aria-label="Etapa ${n}, ${e.lugar}, ${o}" title="${e.lugar}"${n===r?` aria-current="step"`:``}>${a?`✓`:n}</li>`}).join(``),o=n?`En `+ps(r).lugar:`Sigue `+ps(i+1).lugar,s=!n&&(e.tipo===`puentes`||e.tipo===`regiones`)?e.datos.trios>=5&&!e.datos[e.tipo]?`Sumaste un paso con 5 tríos.`:!e.completa&&e.datos.trios<5&&!e.datos[e.tipo]?`5 tríos distintos también suman un paso.`:``:``,c=`<section class="rutaCampana">
    <div><b>Etapas de campaña</b><span>${o}</span></div>
    <ol aria-label="Etapas de campaña">${a}</ol>
    ${s?`<small>`+s+`</small>`:``}</section>`;if(!t.length)return c;let l=t.slice(-7),u=Math.max(1,...l.map(e=>e.datos.puntos)),d=l.map(({datos:e},n)=>`<li aria-label="Mapa ${t.length-l.length+n+1}, ${e.puntos} puntos, ${e.trios} tríos">
      <b>${e.puntos}</b><i style="height:${Math.max(4,Math.round(53*e.puntos/u))}px"></i><span>${e.trios}/9</span></li>`).join(``),f=l.at(-1).datos,p=l.at(-2)?.datos;return`${c}<section class="historia"><div><b>Puntos y tríos</b><span>Último mapa</span></div><ol>${d}</ol>${p?`<div class="comparacion"><span>Último vs. anterior</span><b>${ms(f.puntos-p.puntos)} pts · ${ms(f.trios-p.trios)} ${Math.abs(f.trios-p.trios)===1?`trío`:`tríos`}</b></div>`:``}</section>`}var vs=[{q:0,r:1},Jt,{q:1,r:0}],ys=[`monte`,`soto`,`linde`,`faro`,`bosque`,`hosteria`,`refugio`,`pueblo`,`mercado`,`termas`,`chacra`,`turbal`,`pradera`,`lago`];function bs(e,t,r,i){if(t.inicioPueblo){let t=new I(ee(193));return[[-1,1,5],[0,1,4],[-2,1],[-2,2],[-1,2]].forEach(([e,n,r],i)=>{let a=Je(`pueblo`,94+i,17*i);a.caserio=!0,a.patron=r===void 0?`libre`:`acceso`,a.rumbo=r,t.put(a,0,{q:e,r:n})}),Yn(e,t,r,`caserio`)}let a=[...t.trio].sort((e,t)=>ys.indexOf(e)-ys.indexOf(t)),o=i&&!t.pedido&&(t.indice===1||t.indice===2),s=[r,o,...a].join(`/`),c=new I(ee(193));a.forEach((e,t)=>{let r=e===`monte`&&t===0?23:0,i=Je(e,94+t,r);e===`pueblo`&&(i.caserio=!0),n(e)&&(i.patron=`libre`),o&&e===`pueblo`&&(i.patron=`recta`,i.rumbo=t),c.put(i,0,vs[t])}),Yn(e,c,r,s)}var xs=e=>new Dt(e,!1,!1,!0,!0,!1,1);function Ss(){let e=xs(9);if(!e.place({q:0,r:0},`pueblo`,0,0)||!e.place({q:1,r:0},`soto`))throw Error(`Inicio inválido en Dos calles`);return e}function Cs(e){return e.actualizada?[`Calles`,`Lagos`,`Tríos`]:[`Lagos`,`Tríos`]}function ws(e,t){let n=t===`Calles`,r=t===`Lagos`,i=n?Ss():new Dt(r?15:95,e.clasico,!e.trazado,e.actualizada);n||(i.place({q:0,r:0},`lago`),i.place({q:1,r:0},`bosque`));let a=n?`pueblo`:r?`lago`:`monte`;function o(t){let r={q:n||t?0:1,r:1},o=n?t?5:4:void 0,s=i.calcular(r,a,o);return{celda:r,premio:e.infinito?{...s,extra:0}:s,board:i.preview(r,a,0,o)}}return{antes:o(!1),despues:o(!0)}}var Ts={Calles:[`La calle queda cortada.`,`Las dos calles llegan a la plaza.`,`Girar ficha`],Lagos:[`Los lagos están separados.`,`Los lagos comparten un borde.`,`Juntar lagos`],Tríos:[`El cerro solo toca el bosque.`,`¡Parque! Tres fichas en una esquina.`,`Mover el cerro`]};function Es(e,t,n,r){let{antes:i,despues:a}=ws(n,r),[o,s,c]=Ts[r],l=r===`Calles`;e.innerHTML=`<button id="prueba" aria-labelledby="accionPrueba" aria-describedby="valorPrueba"><canvas aria-hidden="true"></canvas><span id="valorPrueba" aria-live="polite" aria-atomic="true"></span><span id="accionPrueba" class="primary"></span></button>`;let u=e.querySelector(`button`),d=e.querySelector(`canvas`),f=e.querySelector(`#valorPrueba`),p=e.querySelector(`#accionPrueba`),m=new Gn(d);m.setSize(600,468);let h=l?8.7:9.85,g=h*d.height/d.width,_=new B(-h/2,h/2,g/2,-g/2,.1,70),v=new Ie,y=new sn;v.add(y);let b=new N({vertexColors:!0,side:2}),x=En({q:0,r:1}).x,S=En(i.celda),C=En(a.celda),w=matchMedia(`(prefers-reduced-motion: reduce)`).matches,T,E;function D(e){T&&On(T),T=new bt;for(let{cell:n}of e.board.cells.values()){let r=tr(e.board,n,t,b);T.add(r),n.q===e.celda.q&&n.r===e.celda.r&&(E=r)}v.add(T)}function O(e){let t=x+Math.max(0,S.x/2-x)*(1-e),n=r===`Tríos`?-1.95:-1.53;_.position.set(t,13,n+10),_.lookAt(t,0,n),m.render(v,_)}function k(e){if(!l&&!e)return;let t=r===`Tríos`?new U(x,0,-1):C.clone().lerp(En({q:l&&e?1:0,r:0}),.5);t.project(_);let n=d.getContext(`2d`);n.save(),n.translate((1+t.x)*d.width/2,(1-t.y)*d.height/2),n.beginPath(),n.arc(0,0,22,0,Math.PI*2),n.fillStyle=e?`#176148`:`#ab421f`,n.fill(),n.strokeStyle=`#fff7df`,n.lineWidth=3,n.stroke(),n.lineWidth=5,n.lineCap=`round`,n.lineJoin=`round`,n.stroke(new Path2D(e?`M-10 0l7 7 13-15`:`M-7-7L7 7M7-7L-7 7`)),n.restore()}function A(e){let t=e?a:i,{puntos:n,extra:r}=t.premio;D(t),O(Number(e)),k(e),(e||w)&&On(T),u.classList.toggle(`acierto`,e);let d=r?` · +`+r+(r===1?` turno`:` turnos`):``,m=e&&!i.premio.impedida?`<s aria-hidden="true">+`+i.premio.puntos+`</s> `:``,h=t.premio.impedida?`No encaja`:m+`+`+n+` pts`+d;f.innerHTML=`<strong>`+h+`</strong>`+(e?s:o),p.innerHTML=e?W(`undo`)+`Repetir`:(l?W(`turn`):``)+c,u.onclick=e?()=>A(!1):j}function j(){if(w)return A(!0);u.onclick=null;let e=performance.now();function t(n){if(!d.isConnected||!d.closest(`dialog[open]`))return;let r=Math.min(1,Math.max(0,(n-e)/360));if(r===1)return A(!0);let i=r*r*(3-2*r);E.position.lerpVectors(S,C,i),E.position.y+=.55*Math.sin(Math.PI*r),l&&(E.rotation.y=i*Math.PI/3),O(i),requestAnimationFrame(t)}requestAnimationFrame(t)}A(!1)}var Ds=e=>document.getElementById(e),Os=e=>Ds(e);function ks(e,t,n,r){if(Po(e,n))return`Listo para colocar`;if(e.completo&&!e.pedido)return``;if(e.espera)return`Seguí ampliando `+e.nombre+` para conseguir `+V[e.espera.pieza]+`.`;if(r&&!r.completa)return t.mano.includes(r.pieza)?`Otra variante de `+V[r.pieza]:Mo(r.pieza,jo(t,e));if(t.actualizada&&!e.pedido){if(e.indice===1)return`Uní ambas casas a la plaza por calle.`;if(e.indice===2)return`Uní las casas al muelle por calle.`}return r?.completa?``:`Juntá las tres en una esquina.`}function As(e,t){if(e.pedido)return`+45 pts · ${Bo(Vo(t,e))}`;if(e.completo)return t.clasico?`✓ Completado`:`✓ Sello de `+e.nombre;if(t.infinito)return`+50 pts`;let n=t.actualizada?1:2;return`+50 pts · +${n} ${n===1?`turno`:`turnos`}`}function js(e,t,n){if(Po(t,e.previa))return`<button id="volverAlMapa">Volver al mapa</button>`;if(t.espera)return``;if(n&&!e.editando){let e=n.completa?`Probar `+V[n.pieza]:W(`fit`)+` Ver hueco`;return`<button id="verHueco" class="${n.completa?`probar`:``}">${e}</button>`}return e.partida.clasico||t.completo||t.pedido||e.partida.crecimiento&&t.progreso<t.pasos.length-1?``:t.abre?`<span class="desbloqueo"><span aria-hidden="true">${e.imagen(t.abre)}</span><span>Desbloqueás<b>${V[t.abre]}</b></span></span>`:`<span class="desbloqueo">Sello de `+t.nombre+`</span>`}function Ms(e,t){let n=e.partida;if(n.clasico||e.editando)return``;let r=it(t.r).map(t=>{let r=n.regiones[t],i=(n.trazado?Ft:Tt)[t];return!r.inicio||r.cantidad>=i.meta?``:`<button data-region="${t}" aria-label="Ubicar ${i.titulo}, ${r.cantidad} de ${i.meta}. ${i.texto} +50 puntos">
      <span aria-hidden="true">${e.imagen(i.tipo)}</span>${i.titulo} <b>${r.cantidad}/${i.meta}</b>${W(`fit`)}</button>`}).join(``);return r?`<div class="regionesActivas">${r}</div>`:``}function Ns(e,t,n){if(t.inicioPueblo)return`${ls(e.partida,t.r)}<h3>${t.titulo}</h3>
    <figure class="ejemplo"><canvas role="img" aria-label="Un caserío con dos calles hacia un hueco libre"></canvas></figure>
    <p class="pista">Si querés preparar el pueblo, dejá que dos calles apunten al mismo hueco.</p>
    <div class="pieMeta"><button id="volverAlMapa">Volver al mapa</button></div>`;let r=ks(t,e.partida,e.previa,n),{presentes:i}=Fo(e.partida,t,n,e.previa),a=t.trio.map((e,t)=>{let n=i[t];return`<span class="${n?`presente`:`falta`}"><span class="lectura">${n?`En su lugar`:`Falta`} </span>`+(n?W(`check`):``)+V[e]+`</span>`}).join(``),o=e.partida.clasico?``:`<div class="etapasRuta">`+t.pasos.map(n=>{let r=e.partida.logros[n]>0,i=!r&&n===t.indice;return`<span class="${r?`hecho`:i?`actual`:`futuro`}"><span class="lectura">${r?`Cumplido`:i?`Actual`:`Pendiente`} </span>`+(r?W(`check`):``)+Re[n].titulo+`</span>`}).join(``)+`</div>`;return`${ls(e.partida,t.r)}${o}<h3>${t.titulo}</h3>
    <figure class="ejemplo">
      <canvas role="img" aria-label="Tres fichas que comparten una esquina"></canvas>
      <figcaption class="receta">${a}</figcaption>
    </figure>
    ${r?`<p class="pista">`+r+`</p>`:``}
    <div class="pieMeta"><strong>${As(t,e.partida)}</strong>${js(e,t,n)}</div>
    ${Ms(e,t)}`}function Ps(e){if(e.infinito)return``;if(e.estrellas===3)return`¡Ganaste las tres estrellas!`;let t=e.metas[e.estrellas]-e.puntos;if(t>0)return`Te ${t===1?`falta 1 punto`:`faltan `+t+` puntos`} para la ${[`primera`,`segunda`,`tercera`][e.estrellas]} estrella.`;let n=3-e.sellos;return`Para la tercera estrella conseguí `+[n===1?`un sello`:n?n+` sellos`:``,e.puentes?``:`un enlace doble`].filter(Boolean).join(` y `)+`.`}function Fs({partida:e,imagen:t,campana:n}){let r=e.metas.map((t,n)=>`<span class="${n>=e.estrellas?`sin`:``}">${W(`star`)}${t}</span>`).join(``),i=`<button id="practicar"><span aria-hidden="true">${e.actualizada?t(`pueblo`,!0):t(`lago`)}</span>Practicar</button>`;if(e.infinito){let t=e.board.cells.size,n=e.objetivosGanados.length;return`<div class="total"><b>${e.puntos}</b> puntos</div>
      <p class="pista">${t===1?`1 ficha`:t+` fichas`} · ${n===1?`1 objetivo cumplido`:n+` objetivos cumplidos`}</p>${i}`}return`<div class="total"><b>${e.puntos}</b> puntos</div>
    <div class="umbrales" aria-label="${e.estrellas} de 3 estrellas">${r}</div>
    <p class="pista">${Ps(e)}</p>
    ${n?gs(n,t,!1):``}${i}`}function Is(e){let t=e.partida,n=t.metas.map((e,n)=>`<span class="${n>=t.estrellas?`sin`:``}">${W(`star`)}</span>`).join(``);return`<button id="fotoFinal" aria-label="Ampliar y guardar la postal del mapa"><img alt="" hidden><span>Ver postal</span></button>
    <div class="resumenFinal"><b>${t.puntos} puntos</b><span aria-label="${t.estrellas} estrellas">${n}</span></div>
    ${e.ultimoLogro?`<p class="ultimoLogro">✓ Completaste `+e.ultimoLogro+`</p>`:``}
    ${e.campana?gs(e.campana,e.imagen,!0):``}
    <button id="verGanados" class="enlaceHoja">Cumplidos (${t.objetivosGanados.length})</button>`}function Ls({partida:e,record:t,campana:n,imagen:r}){let i=`<dl>${`<div><dt>Récord</dt><dd>${n?.historial.reduce((e,t)=>Math.max(e,t.datos.puntos),t)??t} pts</dd></div><div><dt>Tríos distintos</dt><dd>${e.logros.filter(Boolean).length}/${e.clasico?3:9}</dd></div>`+(e.clasico?``:`<div><dt>Regiones</dt><dd>${e.regiones.filter((t,n)=>t.cantidad>=(e.trazado?Ft:Tt)[n].meta).length}/${Ft.length}</dd></div>`)+(e.estricto?`<div><dt>Retos del mapa</dt><dd>${e.retos}</dd></div>`:``)+(e.actualizada?`<div><dt>Casas conectadas</dt><dd>${e.servicios}</dd></div>
    <div><dt>Pedidos entregados</dt><dd>${e.entregas}</dd></div>
    <div><dt>Sellos</dt><dd>${e.sellos}/3</dd></div>
    <div><dt>Enlaces dobles</dt><dd>${e.puentes}</dd></div>`:``)}</dl>${e.actualizada&&!e.infinito&&e.estrellas<3?`<p>3ª estrella · ${e.metas[2]} pts · 3 sellos · 1 enlace doble</p>`:``}`;return e.infinito||!n?i:gs(n,r,e.fin)+_s(n)+`<details><summary>Detalles de la partida</summary>${i}</details>`}function Rs(){Ds(`inicioFinal`).hidden=!0,delete Ds(`metas`).dataset.hoja,Ds(`misDatos`).hidden=Ds(`selectorRuta`).hidden=Ds(`atras`).hidden=!0,Ds(`titulo`).hidden=Ds(`seguir`).hidden=!1}function zs(e,t){let n=Ds(`metas`),r=Ds(`selectorRuta`),i=Ds(`titulo`),a=Ds(`lista`),o=e.partida.reto,s=e.metas[e.ruta],c=!1,l=e.partida.fin;function u(t){if(c=t===3&&!!o,!c){if(!e.metas[t])return p(`libreta`);s=e.metas[t],e.elegir(t)}p(`objetivo`)}function d(t,r){n.close(),t<3&&e.elegir(t),e.mostrarHueco(r)}function f(t){n.close(),e.localizar(t)}function p(m,h=!1){let g=m===`objetivo`,_=m===`resultado`;n.dataset.hoja=m;let v=m===`practica`;r.hidden=!v,r.setAttribute(`aria-label`,`Elegir práctica`),i.hidden=v,Os(`misDatos`).hidden=m!==`puntaje`&&!_,Os(`misDatos`).textContent=e.campana?`Bitácora`:`Detalles`,Os(`misDatos`).onclick=()=>p(`datos`);let y=g?()=>p(`libreta`):m===`datos`||v&&t!==`practica`?()=>p(t):m===`libreta`&&t===`resultado`?()=>p(`resultado`):e.volverMenu;if(Os(`atras`).hidden=!y,Os(`atras`).onclick=y??null,n.oncancel=e=>{y&&!n.classList.contains(`postal`)&&(e.preventDefault(),y())},Ds(`otro`).hidden=!(e.partida.moves&&m===`puntaje`),Ds(`inicioFinal`).hidden=Ds(`otra`).hidden=Ds(`repetir`).hidden=Ds(`seguir`).hidden=!_,m===`libreta`)i.textContent=e.partida.fin?`Cumplidos`:`Objetivos`,Yo(a,e,l,{elegir:u,probar:d,ubicar:f,cambiar:e=>{l=e,p(`libreta`,!0)}});else if(g){if(i.textContent=c?`Reto del mapa`:e.partida.clasico?`Trío`:s.nombre,c&&o){let t=!e.editando&&!e.previa?.reto?Ro(e.partida):void 0,r=zo(e.partida,o),i=t?.pieza===`monte`&&e.partida.patron(`monte`)===`deshielo`?`Deshielo`:t&&V[t.pieza],s=o.meta>1?(et(o.tipo)?`Mejor tramo `:``)+o.cantidad+`/`+o.meta+` · `:``,c=e.previa?.reto?`<button id="volverAlMapa">Volver al mapa</button>`:t?`<button id="verHueco" class="probar">Probar `+i+`</button>`:``;a.innerHTML=`<h3>${o.titulo}</h3>
          <figure class="ejemplo"><canvas role="img" aria-label="${o.texto}"></canvas>
          <figcaption>${o.texto}</figcaption></figure>
          <p class="pista">${e.previa?.reto?`✓ Listo para colocar`:s+Bo(r)}</p>
          ${et(o.tipo)?`<p class="lugarCuenca">`+Yt[o.tipo].lugar+`</p>`:``}
          <div class="pieMeta"><strong>+${Fe(o)} pts</strong>${c}</div>`,$n(a.querySelector(`canvas`),o,e.zona),a.querySelector(`#volverAlMapa`)?.addEventListener(`click`,()=>n.close()),t&&a.querySelector(`#verHueco`)?.addEventListener(`click`,()=>{n.close(),e.mostrarHueco({pieza:t.pieza,celda:t.celda,giroDeReto:t.giro,completa:!0,vecinas:[]})})}else{let t=s.inicioPueblo||Po(s,e.previa)?null:Ao(e.partida,s);a.innerHTML=Ns(e,s,t),bs(a.querySelector(`canvas`),s,e.zona,e.partida.actualizada),a.querySelector(`#volverAlMapa`)?.addEventListener(`click`,()=>n.close()),t&&a.querySelector(`#verHueco`)?.addEventListener(`click`,()=>d(s.r,t));for(let e of a.querySelectorAll(`[data-region]`))e.onclick=()=>f(Number(e.dataset.region))}}else if(v){i.textContent=`Practicar`;let t=Cs(e.partida).map(t=>{let i=document.createElement(`button`);return i.textContent=t,i.onclick=()=>{for(let e of r.children)e.setAttribute(`aria-pressed`,String(e===i));Es(a,e.zona,e.partida,t),n.scrollTop=0},i});r.replaceChildren(...t),t[0].click()}else if(m===`datos`)i.textContent=e.campana?`Bitácora`:e.partida.fin?`Resultados`:`Mi partida`,a.innerHTML=Ls(e);else if(i.textContent=_?`Tu mapa`:`Puntaje`,a.innerHTML=_?Is(e):Fs(e),_){e.campana&&(Os(`otra`).textContent=(e.campana.lugar===e.campana.proxima.lugar?`Otro mapa en `:`Seguir a `)+e.campana.proxima.lugar,Os(`repetir`).textContent=`Repetir como práctica`),Os(`verGanados`).onclick=()=>p(`libreta`);let t=Os(`fotoFinal`);t.onclick=e.ampliar;let r=t.querySelector(`img`);requestAnimationFrame(()=>requestAnimationFrame(()=>{r.isConnected&&n.open&&!a.hidden&&(r.src=e.foto(),r.hidden=!1)}))}else Os(`practicar`).onclick=()=>p(`practica`);n.open||n.showModal(),(h?a.querySelector(`.estadoObjetivos [aria-pressed="true"]`):v?r.querySelector(`[aria-pressed="true"]`):i)?.focus({preventScroll:!0}),n.scrollTop=0}t===`objetivo`?e.abrirRuta!==void 0&&!e.partida.fin?u(e.abrirRuta):p(`libreta`):p(t)}var Bs=`
  varying vec4 vLago;
  uniform float tiempoLago;

  vec3 superficieLago(vec3 fondo, vec3 sol) {
    vec2 p = vLago.xz;
    float t = tiempoLago;
    // Retirar primero la ondulación fina al alejar la cámara o al ras
    // del agua. Cada onda necesita varios píxeles para definir su cresta.
    float pixel = max(length(dFdx(p)), length(dFdy(p)));
    float fina = 1.0 - smoothstep(0.021, 0.050, pixel);
    float media = 1.0 - smoothstep(0.046, 0.105, pixel);
    float amplia = 1.0 - smoothstep(0.09, 0.24, pixel);
    float hondo = smoothstep(0.0, 0.82, vLago.w);
    float viento = 0.75 + 0.25 * sin(dot(p, vec2(1.7, 0.79)) - t * 0.48);

    // Dos trenes de fondo refractan las ondas cortas. Se suman sus
    // pendientes, no sus colores, para obtener una sola normal.
    vec2 mar = sin(vec2(dot(p, vec2(1.43, 2.68)), dot(p, vec2(-1.86, 3.6))) - t * vec2(0.62, 0.88));
    vec2 q = p + mar * vec2(0.094, 0.063);
    vec2 ola = sin(vec2(dot(q, vec2(2.8, 9.8)), dot(q, vec2(-3.72, 13.37))) - t * vec2(1.28, 1.55));
    vec2 r = q + ola * vec2(0.029, 0.021);
    vec2 rizo = sin(vec2(dot(r, vec2(3.91, 23.8)), dot(r, vec2(-8.4, 32.3))) - t * vec2(1.89, 2.17));
    vec2 pendiente = vec2(0.38 * mar.x - 0.32 * mar.y, 0.54 * mar.x + 0.5 * mar.y) * amplia
                   + vec2(0.26 * ola.x - 0.23 * ola.y, 0.77 * ola.x + 0.57 * ola.y) * media
                   + vec2(0.13 * rizo.x - 0.19 * rizo.y, 0.58 * rizo.x + 0.42 * rizo.y) * fina;
    pendiente *= (0.44 + 0.56 * hondo) * viento;
    vec3 n = normalize(vec3(pendiente.x * 0.15, 1.0, pendiente.y * 0.10));
    vec3 vista = normalize(cameraPosition - vLago.xyz);
    float ras = 1.0 - clamp(dot(n, vista), 0.0, 1.0);
    float fresnel = 0.009 + 0.45 * ras * ras * ras * ras * ras;
    vec3 reflejo = reflect(-vista, n);

    // Bandas suaves de cielo y un borde de luz sobre las crestas.
    // La iluminación de Lambert ya contiene sombra, hora y estación.
    float cielo = smoothstep(0.16, 0.34, reflejo.y) * (1.0 - smoothstep(0.36, 0.83, reflejo.y));
    float cresta = dot(pendiente, vec2(-0.42, 0.87));
    float borde = clamp(fwidth(cresta), 0.11, 0.52);
    float claro = smoothstep(0.61 - borde, 0.61 + borde, cresta);
    float sombra = smoothstep(-0.69 - borde, -0.69 + borde, cresta);
    float brillo = smoothstep(1.34 - borde, 1.34 + borde, cresta) * media;
    float plata = smoothstep(1.82 - borde, 1.82 + borde, cresta) * fina;
    vec3 luz = vec3(0.45, 0.90, 1.0) * (0.21 + sol * 0.78);
    vec3 agua = fondo * (0.855 + 0.135 * sombra + 0.155 * claro + 0.062 * cresta + 0.045 * mar.x * amplia);
    agua = mix(agua, luz, fresnel * (0.55 + 0.45 * cielo));
    return agua + luz * (0.008 * cielo + 0.084 * brillo + 0.235 * plata);
  }
`,Vs=class{material=new N({vertexColors:!0,side:2});reloj={value:0};visibles=new Set;ultimo=-1/0;constructor(){this.material.onBeforeCompile=e=>{e.uniforms.tiempoLago=this.reloj,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float calado; varying vec4 vLago;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          vLago = vec4((modelMatrix * vec4(transformed, 1.0)).xyz, (calado - 1.0) / 254.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+Bs).replace(`#include <opaque_fragment>`,`
          if (vLago.w >= 0.0) {
            vec3 sol = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.001));
            outgoingLight = superficieLago(outgoingLight, sol);
          }
          #include <opaque_fragment>`)}}incluir(e){e.material=this.material,e.layers.enable(1),e.onBeforeRender=()=>this.visibles.add(e)}cuadro(e,t){this.visibles.clear(),this.avanzar(e,t)}avanzar(e,t){t||(this.reloj.value+=Math.max(0,Math.min(120,e-this.ultimo))*.001),this.ultimo=e}animar(e,t,n,r){if(!this.visibles.size||e-this.ultimo<1e3/16)return;this.avanzar(e,!1);let i=r.layers.mask,a=t.autoClear,o=n.matrixWorldAutoUpdate;try{r.layers.set(1),t.autoClear=n.matrixWorldAutoUpdate=!1;for(let{geometry:e}of this.visibles)e.setDrawRange(e.userData.inicioAgua,1/0);t.render(n,r)}finally{for(let{geometry:e}of this.visibles)e.setDrawRange(0,1/0);r.layers.mask=i,t.autoClear=a,n.matrixWorldAutoUpdate=o}}},Hs=e=>Cn(e,0,1),Us=2*Math.PI,Ws=(e,t)=>.56+.28*Math.sin(e*.78-t)+.16*Math.cos(e*1.63-t*2);function Gs(e){let t=document.createElement(`canvas`);t.width=t.height=32;let n=t.getContext(`2d`),r=n.createRadialGradient(16,16,0,16,16,16),i=e?`187,200,230`:`255,249,233`;return r.addColorStop(0,`rgba(`+i+`,1)`),r.addColorStop(.49,`rgba(`+i+`,0.63)`),r.addColorStop(1,`rgba(`+i+`,0)`),n.fillStyle=r,n.fillRect(0,0,32,32),t}var Ks=class{copas=[];bocas=[];hogares=[];hojas=[];plumas=[];pendiente=!0;inicio=-1/0;sync(e,t){this.pendiente=!0,this.bocas=e,this.copas=[];for(let e of t.children){let t=e.children.at(-1);if(!(t instanceof T))continue;let{rodales:n,arboles:r}=t.geometry.userData,i=n?.findIndex(e=>e.especie===`lenga`||e.especie===`nire`);if(i===void 0||i<0||!r?.[i])continue;let a=r[i];this.copas.push(new U(a.x,a.y+(n[i].especie===`lenga`?.95:.65),a.z).add(e.position))}}invalidar(){this.pendiente=!0}encuadrar(e){this.pendiente=!1;let t=e.focal/e.distance,{left:n,right:r,top:i,bottom:a}=e.area,o=(e,t,o=0)=>e>n-o&&t>i-o&&e<r+o&&t<a+o;if(this.hogares.length=this.hojas.length=0,!(t<10)){if(t>15)for(let t of this.bocas){let n=e.project(t);if(!n.visible||!o(n.x,n.y,16))continue;let r=e.focal/t.distanceTo(e.cam.position);if(!(r<12||this.hogares.some(e=>(n.x-e.x)**2+(n.y-e.y)**2<Math.max(46,1.46*r)**2))&&(this.hogares.push({x:n.x,y:n.y,fase:t.x*2.33+t.z*3.17,escala:r}),this.hogares.length>=14))break}if(t>24&&e.tilt>.46)for(let t of this.copas){let n=e.project(t);if(n.visible&&o(n.x,n.y,-10)&&this.hojas.push(t),this.hojas.length===6)break}}}draw(e,t,n,r,i,a,o){if(o){this.inicio=n;return}if(this.pendiente&&this.encuadrar(t),!this.hogares.length&&!this.hojas.length)return;let s=Hs((n-this.inicio)*1.9),c=t.focal/t.distance;if(e.save(),this.hogares.length){let a=this.plumas[Number(r)]??=Gs(r),o=Math.cos(t.yaw)-.24*Math.sin(t.yaw),c=(Math.sin(t.yaw)+.24*Math.cos(t.yaw))*Math.sin(t.tilt),l=Math.cos(t.tilt);for(let t of this.hogares){let r=Ws(n,t.fase*.14),u=s*(i?.36:.24)*Hs((t.escala-12)/25)*(.63+.37*Math.sin(n*.7+t.fase));for(let i=0;i<5;i++){let s=n*.29+t.fase+i/5,d=s-Math.floor(s),f=d*d*(.25+.59*r)+.046*d*Math.sin(n+t.fase-d*6),p=t.x+f*o*t.escala,m=t.y+(f*c-d*l*.96)*t.escala,h=(.053+.15*d)*t.escala;e.globalAlpha=u*(1-d)*Hs(d*9),e.drawImage(a,p-h,m-h,2*h,2*h)}}}if(this.hojas.length&&!i&&!r&&n%17<4.2){let r=this.hojas[Math.floor(n/17)%this.hojas.length],i=new U;for(let o=0;o<3;o++){let l=(n%17-o*.43)/3.3;if(l<=0||l>=1)continue;let u=8*l+o*1.9,d=t.project(i.set(r.x+1.39*l+.14*Math.sin(u),r.y+.16+.27*Math.sin(u)-.54*l,r.z+.32*l+.17*Math.cos(u))),f=Cn(.031*c,1.2,4);e.fillStyle=a?o?`#ffbd50`:`#ed722b`:o?`#e4d36c`:`#bedd72`,e.globalAlpha=.86*s*Math.sin(l*Math.PI),e.beginPath(),e.ellipse(d.x,d.y,f,f*(.18+.29*Math.abs(Math.sin(u*1.8))),u*1.3,0,Us),e.fill()}}e.restore()}},qs=e=>{let t=wt(e?.def);return t===`lago`||t===`pradera`||t===`turbal`};function Js(e,t,n,r,i,a){let o=.11+.72*r*Math.sin(n)+t*i,s=-.08+r*Math.sin(n-.72)+t*i,c=.48*Math.sin(t*a-o),l=c+.52*Math.sin(t*a-s),u=c*.4+l*.6,d=.095*r*(1-Math.sin(n-.72));e.fillStyle=`#263038`,e.beginPath(),e.moveTo(-.18,0),e.quadraticCurveTo(-.26,c,-.29-d,u),e.lineTo(-.31-d,(u+l)/2),e.lineTo(-.22-d,u),e.lineTo(-.23-d,l*.96),e.lineTo(-.15-d,u),e.lineTo(-.13-d,l),e.quadraticCurveTo(.16,c,.15,0),e.fill(),e.fillStyle=t<0?`#a7a9a2`:`#818c8d`,e.beginPath(),e.moveTo(-.14,0),e.lineTo(-.13,c),e.lineTo(-.04-d*.4,u),e.quadraticCurveTo(.12,c,.15,0),e.fill()}function Ys(e,t,n,r){let i=t*(16+.42*n)+n*2.2,a=Cn(.46+1.26*Math.cos(t*1.9+n*.81),0,1),o=.12*Math.sin(t*1.16+n*.25);Js(e,-1,i,a,o,r),e.fillStyle=`#904737`,e.beginPath(),e.moveTo(-.25,0),e.lineTo(-.64,.07),e.lineTo(-.67,.02),e.lineTo(-.24,-.04),e.fill(),e.fillStyle=`#252e35`,e.beginPath(),e.moveTo(-.42,-.06),e.quadraticCurveTo(.14,-.18,.24,0),e.quadraticCurveTo(.12,.18,-.42,.06),e.lineTo(-.37,0),e.fill(),e.fillStyle=`#eed196`,e.beginPath(),e.moveTo(.07,-.1),e.quadraticCurveTo(.29,-.05,.42,-.12),e.quadraticCurveTo(.56,-.16,.55,-.01),e.quadraticCurveTo(.35,0,.22,.08),e.lineTo(.07,.07),e.fill(),e.fillStyle=`#262930`,e.beginPath(),e.moveTo(.46,-.07),e.quadraticCurveTo(.76,-.12,.87,.13),e.quadraticCurveTo(.68,-.02,.46,.02),e.fill(),Js(e,1,i,a,o,r)}function Xs(e,t,n){let{left:r,right:i,top:a,bottom:o}=t.area,s=1/0,c;for(let n of e.cells.values()){if(!qs(n))continue;let{x:e,y:l,visible:u}=t.project(En(n.cell));if(!u||e<r||e>i||l<a||l>o)continue;let d=(e-(i+r)/2)**2+(l-(o+a)/2)**2;d<s&&(s=d,c=n)}if(!c)return;let l=En(c.cell,2.25),u=t.focal/l.distanceTo(t.cam.position),d=n%2?-1:1,f=t.yaw+.22*Math.cos(n*2.2),p=new U(Math.cos(f)*d,0,-Math.sin(f)*d);return{centro:l,frente:p,lado:new U(-p.z,0,p.x),cell:c.cell,ancho:(i-r)/u,envergadura:Cn(.52*u,12,i-r<600?24:34)/u}}var Zs=class{board;pasada=-1;ruta;pausa=-1/0;pos=new U;sync(e){this.board=e,this.ruta&&!qs(e.get(this.ruta.cell))&&(this.ruta=void 0)}draw(e,t,n,r){if(!r||!this.board){this.pausa=n;return}let i=(n-18)%76;if(i<0||i>=8||t.focal/t.distance<6)return;let a=Math.floor((n-18)/76);if(a!==this.pasada&&(this.pasada=a,this.ruta=Xs(this.board,t,a)),!this.ruta)return;let{centro:o,frente:s,lado:c,ancho:l,envergadura:u}=this.ruta,d=.93*Cn(Math.min(i,8-i,n-this.pausa)*1.6,0,1),f=1+(a+1)%3;for(let n=f-1;n>=0;n--){let r=i-4-n*.13,a=n?(.49+.88*n)*u:0,f=(n===0?0:n===1?1.11:-1.02)*u,p=this.pos.copy(o).addScaledVector(s,r*l*.15-a).addScaledVector(c,f+l*.026*Math.sin(r*.87));p.y+=u*(.24*Math.sin(r*1.25)-n*.08);let m=t.project(p);if(!m.visible)continue;let h=p.distanceTo(t.cam.position),g=Math.asin(Cn((t.cam.position.y-p.y)/h,-1,1)),_=Math.min(18,u*t.focal/(2*h)),v=t.project(p.add(s).addScaledVector(c,.15*Math.cos(r*.87))),y=v.x-m.x,b=v.y-m.y;e.save(),e.globalAlpha=d,e.translate(m.x,m.y),e.rotate(Math.atan2(b,y)),e.scale(_,y<0?-_:_),Ys(e,i,n,g),e.restore()}}},Qs=e=>Te(e.q,e.r,2),$s=.12,ec=3.2,tc=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),nc=(e,t,n)=>({x:e.x+(t.x-e.x)*n,z:e.z+(t.z-e.z)*n});function rc(e,t){let n=e.map(Qs),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[e,t]of n)r=Math.min(r,e-2.4),i=Math.max(i,e+2.4),a=Math.min(a,t-2.4),o=Math.max(o,t+2.4);let s=Math.ceil((i-r)/$s),c=Math.ceil((o-a)/$s);if(s*c>15e5)return;let l=new Uint8Array(s*c),u=e=>Math.round((e-r)/$s),d=e=>Math.round((e-a)/$s);for(let[e,t]of n)for(let n=d(t-2);n<=d(t+2);n++){let i=Math.min(or,2*or-Math.sqrt(3)*Math.abs(a+n*$s-t));i>0&&l.fill(255,n*s+Math.ceil((e-i-r)/$s),n*s+Math.floor((e+i-r)/$s)+1)}for(let e of t){let{x:t,z:n}=e.position,r=e.geometry.getAttribute(`position`).array;for(let e=0;e<r.length;e+=9){if(Math.max(r[e+1],r[e+4],r[e+7])<=-.26+.018)continue;let i=Math.max(0,u(t+Math.min(r[e],r[e+3],r[e+6]))),a=Math.min(s-1,u(t+Math.max(r[e],r[e+3],r[e+6])));if(a<i)continue;let o=Math.max(0,d(n+Math.min(r[e+2],r[e+5],r[e+8]))),f=Math.min(c-1,d(n+Math.max(r[e+2],r[e+5],r[e+8])));for(let e=o;e<=f;e++)l.fill(0,e*s+i,e*s+a+1)}}for(let e=s;e<l.length;e++)l[e]&&(l[e]=Math.min(l[e],l[e-1]+3,l[e-s]+3,l[e-s-1]+4,l[e-s+1]+4));for(let e=l.length-s-1;e>=0;e--)l[e]&&(l[e]=Math.min(l[e],l[e+1]+3,l[e+s]+3,l[e+s-1]+4,l[e+s+1]+4));let f=e=>({x:r+e%s*$s,z:a+Math.floor(e/s)*$s}),p=e=>l[d(e.z)*s+u(e.x)],m=new Int32Array(l.length),h=new Int32Array(l.length),g=[1,s,-1,-s,s+1,s-1,-s+1,-s-1];function _(e,t,n,r=20){let[i,a]=Qs(e),[o,c]=Qs(t),v=0;h.fill(-1);for(let e=d(a-1.5);e<=d(a+1.5);e++)for(let t=u(i-1.5);t<=u(i+1.5);t++){let n=e*s+t;l[n]>=r&&tc(f(n),{x:i,z:a})<1.5&&(m[v++]=n,h[n]=n)}for(let e=0;e<v;e++){let t=m[e];if(l[t]>=r&&Math.abs(t%s-u(o))<=13&&tc(f(t),{x:o,z:c})<1.5){let e=[f(t)];for(;h[t]!==t;)t=h[t],e.push(f(t));let r=ic(e.reverse(),e=>p(e)>=n,$s*(n/Math.sqrt(10)-1.65));return r.escala=ac(r,p),r}for(let e of g){let r=t+e;l[r]>=n&&h[r]<0&&(h[r]=t,m[v++]=r)}}if(r>n)return _(e,t,n,n)}return _}function ic(e,t,n){let r=[e[0]];for(let n=0;n<e.length-1;){let i=Math.min(e.length-1,n+48);for(;i>n+1;i--){let r=4*(i-n),a=1;for(;a<r&&t(nc(e[n],e[i],a/r));)a++;if(a===r)break}let a=Math.ceil(tc(e[n],e[i])/($s*.4));for(let t=1;t<=a;t++)r.push(nc(e[n],e[i],t/a));n=i}for(let e=0;e<32;e++)for(let e=1;e<r.length-1;e++){let n=nc(r[e-1],r[e+1],.5);t(n)&&(r[e]=n)}let i=[0];for(let e=1;e<r.length;e++)i.push(i[e-1]+tc(r[e-1],r[e]));let a=i[i.length-1],o=Math.ceil(a/.04),s=[],c=1;for(let e=0;e<o;e++){let t=e*a/o;for(;i[c]<=t;)c++;s.push(nc(r[c-1],r[c],(t-i[c-1])/(i[c]-i[c-1])))}return s.push(r[r.length-1]),{puntos:s,paso:a/o,largo:a,radio:n,escala:n}}function ac(e,t){let n=e=>$s*(t(e)/Math.sqrt(10)-1.65),r=Math.min(.56,n(e.puntos[0]),n(e.puntos[e.puntos.length-1])),i={x:0,z:0},a={x:0,z:0},o={x:0,z:0};for(let t=0;t<e.puntos.length&&r>e.radio;t++){let s=e.puntos[t];uc(e,t*e.paso-.34,i),uc(e,t*e.paso+.34,a);let c=tc(i,a),l=(a.x-i.x)/c,u=(a.z-i.z)/c;for(let e=-10;e<=10;e++)if(o.x=s.x+l*r*e/10,o.z=s.z+u*r*e/10,n(o)<r*.37){r-=.04,t--;break}}return Math.max(e.radio,r)}function oc(e,t,n){let r=[];for(let[n,i]of t)i>=0&&r.push(j(e.cells.get(n).cell,i));let i=new Set;for(let t of r){if(i.has(H(t)))continue;let a=[t];i.add(H(t));for(let t of a)for(let n of ut(t))!i.has(H(n))&&e.get(n)?.def.kind===`lago`&&(i.add(H(n)),a.push(n));if(a.length<16)continue;let o=new Set(a.map(H)),s=r.filter(e=>o.has(H(e))),c=s.flatMap((e,t)=>s.slice(t+1).map(t=>({a:e,b:t,d:S(e,t)}))).filter(({d:e})=>e>=3).sort((e,t)=>t.d-e.d);if(!c.length)continue;let l=rc(a,n);if(l)for(let e of[18,15,12,10])for(let{a:t,b:n}of c){let r=l(t,n,e);if(r)return r}}}function sc(){let e=new E,t=16773583,n=11426346,r=1129288,i=15025184,a=[[0,.98],[.28,.57],[.34,.19],[.33,-.61],[.23,-.88],[-.23,-.88],[-.33,-.61],[-.34,.19],[-.28,.57]],o=(t,n,r)=>{let[i,o]=a[t%a.length];return e.punto(r*i,n,r*o)};for(let r=0;r<a.length;r++)e.cara(i,o(r,-.06,.84),o(r,.11,.94),o(r+1,.11,.94),o(r+1,-.06,.84)),e.cara(t,o(r,.11,.94),o(r,.24,1),o(r+1,.24,1),o(r+1,.11,.94)),e.cara(n,o(r,.24,1),[0,.24,0],o(r+1,.24,1));e.caja(r,0,.365,-.08,.49,.25,1.2),e.caja(t,0,.27,-.08,.52,.07,1.22);for(let n=0;n<=5;n++)e.caja(t,0,.381,-.68+.24*n,.51,.2,.03);e.caja(t,0,.48,-.08,.57,.074,1.32),e.caja(2454657,0,.605,.235,.38,.18,.355),e.caja(t,0,.703,.235,.46,.06,.45),e.caja(16492315,0,.65,-.185,.16,.27,.19),e.caja(r,0,.795,-.185,.17,.075,.2);for(let t of[-.17,.17])e.caja(i,t,.566,-.45,.125,.11,.3);return e.caja(n,0,.46,-.78,.025,.48,.025),e.cara(i,[0,.7,-.78],[0,.57,-.78],[.07,.61,-.99]),new T(e.terminar(),new N({vertexColors:!0,side:2}))}var cc=12;function lc(){let e=new qt;e.setAttribute(`position`,new an(new Float32Array(156),3));let t=[];for(let e=0;e<48;e+=2)t.push(e,e+1,e+4,e+1,e+5,e+4);e.setIndex(t);let n=new T(e,new we({color:12910584,side:2,transparent:!0,opacity:.78,depthWrite:!1}));return n.frustumCulled=!1,n}function uc(e,t,n){let r=Math.max(0,Math.min(e.puntos.length-1,t/e.paso)),i=Math.min(Math.floor(r),e.puntos.length-2),a=e.puntos[i],o=e.puntos[i+1];n.x=a.x+(o.x-a.x)*(r-i),n.z=a.z+(o.z-a.z)*(r-i)}var dc=class{grupo=new bt;barco=sc();estela=lc();ruta;firma=``;ultimo=-1/0;reloj=0;p={x:0,z:0};a={x:0,z:0};b={x:0,z:0};constructor(){this.grupo.visible=!1,this.grupo.add(this.barco,this.estela)}sync(e,t,n){let r=[];if(e.cells.size>=18&&t.size>=2)for(let t of n){let n=e.get(t.userData.cell)?.def.kind;(n===`lago`||n===`linde`)&&r.push(t)}let i=r.map(e=>e.geometry.id).join(`,`);if(this.firma===i)return;this.firma=i;let a=this.ruta;this.ruta=i?oc(e,t,r):void 0,this.grupo.visible=!!this.ruta,this.ruta&&(this.barco.scale.setScalar(this.ruta.escala),a?(Math.abs(this.ruta.largo-a.largo)>.05||tc(this.ruta.puntos[0],a.puntos[0])>.1)&&this.reubicar(this.ruta):this.reloj=this.ruta.largo*.38,this.dibujar(this.ruta))}reubicar(e){let t=0,n=1/0;for(let r=0;r<e.puntos.length;r++){let i=tc(this.barco.position,e.puntos[r]);i<n&&(n=i,t=r*e.paso)}let r=Math.cos(this.rumbo(e,t,.34)-this.barco.rotation.y)<0,i=Math.max(0,Math.min(e.largo,r?e.largo-t:t)),a=i<.5?Math.sqrt(2*i):i>e.largo-.5?e.largo+1-Math.sqrt(2*(e.largo-i)):i+.5;this.reloj=a+(r?e.largo+1+ec:0)}get posicion(){return this.grupo.visible?this.barco.position:void 0}tick(e,t){return!this.ruta||t||e-this.ultimo<50?!1:(this.reloj+=Math.min(.1,(e-this.ultimo)/1e3),this.ultimo=e,this.dibujar(this.ruta),!0)}rumbo(e,t,n){return uc(e,t-n,this.a),uc(e,t+n,this.b),Math.atan2(this.b.x-this.a.x,this.b.z-this.a.z)}dibujar(e){let t=e.largo+1,n=t+ec,r=this.reloj%n,i=this.reloj%(n*2)<n,a=Math.max(0,Math.min(r,1,t-r)),o=r<1?r*r/2:r<t-1?r-.5:e.largo-a*a/2,s=Math.max(0,(r-t)/ec),c=i?o:e.largo-o;uc(e,c,this.p),this.barco.position.set(this.p.x,jn+.008*Math.sin(this.reloj*3),this.p.z);let l=this.rumbo(e,c,.34)+(i?0:Math.PI)+Math.PI*s*s*(3-2*s);if(this.barco.rotation.set(0,l,.023*Math.sin(this.reloj*2.3),`YXZ`),this.estela.visible=a>.1,!this.estela.visible)return;this.estela.material.opacity=.79*a;let u=this.estela.geometry.getAttribute(`position`);for(let t=0;t<=cc;t++){let n=t/cc,r=c+(i?-1:1)*e.radio*(.15+n*2.85)*a;uc(e,r,this.p);let o=this.rumbo(e,r,.18);for(let r=0;r<4;r++){let i=(r%2?.135:-.05)*(1-n),a=(r<2?-1:1)*e.radio*(.32+.57*n+i);u.setXYZ(4*t+r,this.p.x+Math.cos(o)*a,jn+.021,this.p.z-Math.sin(o)*a)}}u.needsUpdate=!0}},fc=new WeakMap,pc=new G(16760403),mc=e=>Math.max(0,Math.min(1,e));function hc(e,t){let n=e.geometry,r=n.getAttribute(`position`),i=n.getAttribute(`normal`),a=!!n.index,o=t.slice(),s=[],c=e.matrixWorld.elements;for(let n=0;n<r.count;n++){let l=n*3,u=t[l],d=t[l+1],f=t[l+2];if(u>2||Math.abs(u-pc.r)+Math.abs(d-pc.g)+Math.abs(f-pc.b)<1e-4){s.push(l);continue}let p=i.getY(n),m=e.userData.casa&&p<0&&p>-.98?-p:p,h=r.getY(n);if(m<.12||h<-.03)continue;let g=r.getX(n)+c[12],_=r.getZ(n)+c[14],v=dn(g*1.18,_*1.18,611)-.5,y;if(a){let e=dn(g*5,_*5,994)-.5,t=mc((h-.2)*1.15),n=mc((u/(d+.001)-.95)*3.5)*(1-t),r=mc((m-.27+t*.24)*1.8);y=mc(.73+v*.76+e*.18+t*.21)*r*(1-.79*n),h>.8&&f>.55&&(y*=.26)}else if(!e.userData.casa&&d>u*1.2&&d>f*1.13){let e=n-n%3;y=(.04+.52*mc((h-Math.min(r.getY(e),r.getY(e+1),r.getY(e+2))-.035)*4.2)+.2*m)*(.83+.43*v)}else y=mc((m-.18)*1.85)*(.55+v*.34+i.getX(n)*.16)*(h<.17?.48:1);let b=.87+m*.1+v*.12;o[l]+=(.73*b-u)*y,o[l+1]+=(.84*b-d)*y,o[l+2]+=(.98*b-f)*y}return{base:t,nieve:o,vidrios:s}}function gc(e,t){e.traverse(e=>{if(!(e instanceof T))return;let n=e.geometry,r=n.getAttribute(`color`);if(!(r instanceof Pt)||!(r.array instanceof Float32Array)||r.itemSize!==3)return;let i=fc.get(n),a=t&&!e.userData.agua&&!n.userData.ribera;if(!i||r.array!==i.base&&r.array!==i.nieve){if(!a||!n.hasAttribute(`normal`)||!n.hasAttribute(`position`))return;i=hc(e,r.array),fc.set(n,i)}let o=a?i.nieve:i.base;if(r.array!==o){for(let e of i.vidrios)o[e]=r.array[e],o[e+1]=r.array[e+1],o[e+2]=r.array[e+2];r.array=o,r.needsUpdate=!0}})}var _c=ee(5289),vc=Array.from({length:120},()=>({x:_c(),y:_c(),fase:_c()*Math.PI*2,velocidad:.74+_c()*.56}));function yc(e,t,n,r){if(n<=0||r<=0)return;let i=Math.min(vc.length,Math.max(30,Math.round(n*r/6500)));e.save();for(let a=0;a<3;a++){e.beginPath(),e.fillStyle=a===0?`rgba(255,255,255,.42)`:a===1?`rgba(255,255,255,.69)`:`rgba(255,255,255,.53)`;for(let o=a;o<i;o+=3){let i=vc[o],s=t*i.velocidad,c=(.65+a*.55)*i.velocidad,l=(i.x*(n+40)+s*(4+a*2)+12*Math.sin(s*.64+i.fase))%(n+40)-20,u=(i.y*(r+10)+s*(14+a*11))%(r+10)-5;e.moveTo(l+c,u),e.arc(l,u,c,0,Math.PI*2)}e.fill()}e.restore()}var bc=new Uint8ClampedArray(4097),xc=new G;for(let e=0;e<bc.length;e++)bc[e]=255*xc.setRGB(e/4096,0,0).convertLinearToSRGB().r;var Sc=e=>bc[Math.min(4096,Math.max(0,e*4096|0))],Cc=new Float32Array(16384);for(let e=0;e<Cc.length;e++){let t=Math.imul(e^7351,2146121005);Cc[e]=(Math.imul(t^t>>>15,2221713035)>>>0)/4294967296}function wc(e,t){let n=Math.floor(e),r=Math.floor(t),i=n&127,a=n+1&127,o=(r&127)*128,s=(r+1&127)*128,c=e-n,l=t-r;return(Cc[o+i]*(1-c)+Cc[o+a]*c)*(1-l)+(Cc[s+i]*(1-c)+Cc[s+a]*c)*l}var Tc={deep:new G(.012,.155,.29),shallow:new G(.014,.425,.491),sky:new G(.64,.86,.85)},Ec=class{shadowMap={needsUpdate:!0};domElement;ctx;ratio=1;image;depth=new Float32Array;scratch=new Float32Array;frustum=new v;projection=new De;shadowProjection=new De;viewToShadow=new De;shadows=new Float32Array;shadowSize=0;bias=0;contrast=1;sunDirection=new U;skyDirection=new U;sunColor=new G;sky=new G;ground=new G;shadowLight;origin=new U;ab=new U;ac=new U;rayX=0;rayY=0;offsetX=0;offsetY=0;near=0;far=0;constructor(e){this.domElement=e,this.ctx=e.getContext(`2d`,{alpha:!0})}setPixelRatio(e){this.ratio=e}setSize(e,t){let n=Math.max(1,Math.round(e*this.ratio)),r=Math.max(1,Math.round(t*this.ratio));(this.image?.width!==n||this.image.height!==r)&&(this.domElement.width=n,this.domElement.height=r,this.image=this.ctx.createImageData(n,r),this.depth=new Float32Array(n*r))}render(e,t){let n=this.image;if(!n)return;e.updateMatrixWorld(),t.updateWorldMatrix(!0,!1);let r=[],i;if(this.sky.setHex(0),this.ground.setHex(0),e.traverseVisible(e=>{t.layers.test(e.layers)&&(e instanceof T?r.push(e):e instanceof sn?i=e:e instanceof _t&&(this.skyDirection.setFromMatrixPosition(e.matrixWorld).normalize(),this.sky.copy(e.color).multiplyScalar(e.intensity/Math.PI),this.ground.copy(e.groundColor).multiplyScalar(e.intensity/Math.PI)))}),i?(i.target.updateWorldMatrix(!0,!1),this.sunDirection.setFromMatrixPosition(i.matrixWorld).sub(new U().setFromMatrixPosition(i.target.matrixWorld)).normalize(),this.sunColor.copy(i.color).multiplyScalar(i.intensity/Math.PI)):this.sunColor.setHex(0),i?.castShadow&&(this.shadowMap.needsUpdate||this.shadowLight!==i)){let e=i.shadow;e.updateMatrices(i);let t=e.camera;this.shadowProjection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.shadowProjection);let n=this.shadowSize=Math.min(1536,e.mapSize.x);this.shadows.length!==n*n&&(this.shadows=new Float32Array(n*n)),this.shadows.fill(2);let a=(t.right-t.left)/n;this.bias=2*(Math.max(a*.75,e.normalBias)/(t.far-t.near)-e.bias),this.contrast=e.intensity;for(let e of r)e.castShadow&&(!e.frustumCulled||this.frustum.intersectsObject(e))&&this.draw(e,this.shadowProjection,n,n,this.shadows);this.shadowMap.needsUpdate=!1}this.shadowLight=i?.castShadow?i:void 0;let{width:a,height:o,data:s}=n,c=t.projectionMatrix.elements;this.rayX=2/(a*c[0]),this.rayY=-2/(o*c[5]),this.offsetX=(1/a-1+c[8])/c[0],this.offsetY=(1-1/o+c[9])/c[5],this.near=-1/t.near,this.far=-1/t.far,this.viewToShadow.multiplyMatrices(this.shadowProjection,t.matrixWorld),this.projection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projection),s.fill(0),this.depth.fill(0);let l=[];for(let e of r){if(e.frustumCulled&&!this.frustum.intersectsObject(e))continue;let n=e.geometry.boundingSphere?.center,r=(n?this.origin.copy(n):this.origin.set(0,0,0)).applyMatrix4(e.matrixWorld).applyMatrix4(t.matrixWorldInverse).z,i=!Array.isArray(e.material)&&e.material.transparent;l.push({mesh:e,distance:i?t.far+r:-r-t.far})}l.sort((e,t)=>e.mesh.renderOrder-t.mesh.renderOrder||e.distance-t.distance);for(let{mesh:e}of l)this.draw(e,this.projection,a,o,this.depth,s);this.ctx.putImageData(n,0,0)}visibility(e,t,n){let r=this.viewToShadow.elements,i=this.rayX*e+this.offsetX,a=this.rayY*t+this.offsetY,o=this.shadowSize,s=((r[0]*i+r[4]*a-r[8])*n+r[12]+1)*o*.5-.5,c=(1-r[13]-(r[1]*i+r[5]*a-r[9])*n)*o*.5-.5,l=(r[2]*i+r[6]*a-r[10])*n+r[14]-this.bias;if(s<0||c<0||s>=o-1||c>=o-1||l>1||l<-1)return 1;let u=(c|0)*o+(s|0),d=s-(s|0),f=c-(c|0),p=this.shadows,m=(p[u]<l?1-d:0)+(p[u+1]<l?d:0),h=(p[u+o]<l?1-d:0)+(p[u+o+1]<l?d:0);return 1-this.contrast*(m*(1-f)+h*f)}draw(e,t,n,r,i,a){let o=e.geometry,c=e.material;if(Array.isArray(c)||!c.visible||c.opacity<=0)return;let l=c instanceof le&&o.getAttribute(`depth`),u=c instanceof N;if(!l&&!u&&!(c instanceof we))return;let d=l?c.userData.lake??Tc:Tc,f=c instanceof le?d.shallow:c.color,p=l?c.uniforms.time?.value??c.uniforms.t?.value??0:0,m=e.matrixWorld.elements,h=new De().multiplyMatrices(t,e.matrixWorld).elements,g=o.getAttribute(`position`).array,_=o.getAttribute(`normal`)?.array,v=c.vertexColors?o.getAttribute(`color`)?.array:null,y=g.length/3,b=o.index?.array,x=!!a&&u,S=x&&(c.flatShading||!_),C=x&&this.shadowLight&&e.receiveShadow,w=x&&!S?5:3;this.scratch.length<y*w&&(this.scratch=new Float32Array(y*w));let T=this.scratch,E=new s().getNormalMatrix(e.matrixWorld),D=E.elements,O=this.sunDirection,k=this.skyDirection;for(let e=0,t=0;e<g.length;e+=3,t+=w){let i=g[e],o=g[e+1],s=g[e+2],c=a?h[3]*i+h[7]*o+h[11]*s+h[15]:1;if(c<=0){T[t+2]=0;continue}let l=1/c;if(T[t]=((h[0]*i+h[4]*o+h[8]*s+h[12])*l+1)*n*.5,T[t+1]=(1-(h[1]*i+h[5]*o+h[9]*s+h[13])*l)*r*.5,T[t+2]=a?-l:h[2]*i+h[6]*o+h[10]*s+h[14],!x||S)continue;let u=_[e],d=_[e+1],f=_[e+2],p=D[0]*u+D[3]*d+D[6]*f,m=D[1]*u+D[4]*d+D[7]*f,v=D[2]*u+D[5]*d+D[8]*f,y=1/Math.sqrt(p*p+m*m+v*v||1);T[t+3]=(p*O.x+m*O.y+v*O.z)*y,T[t+4]=(p*k.x+m*k.y+v*k.z)*y}let A=e.matrixWorld.determinant()<0,j=Math.min(b?b.length:y,o.drawRange.start+o.drawRange.count),M=a?this.near:-1,ee=a?this.far:1;for(let e=o.drawRange.start;e<j;e+=3){let t=b?b[e]:e,o=b?b[e+1]:e+1,s=b?b[e+2]:e+2,u=t*w,h=o*w,_=s*w,y=T[u+2],D=T[h+2],j=T[_+2];if(a&&(!y||!D||!j)||Math.max(y,D,j)<M||Math.min(y,D,j)>ee)continue;let N=T[u],te=T[h],P=T[_],ne=Math.max(0,Math.ceil(Math.min(N,te,P)-.5)),re=Math.min(n-1,Math.floor(Math.max(N,te,P)-.5));if(ne>re)continue;let F=T[u+1],ie=T[h+1],I=T[_+1],ae=Math.max(0,Math.ceil(Math.min(F,ie,I)-.5)),oe=Math.min(r-1,Math.floor(Math.max(F,ie,I)-.5));if(ae>oe)continue;let se=(ie-I)*(N-P)+(P-te)*(F-I);if(Math.abs(se)<1e-7)continue;let ce=se>0!==A;if(a&&c.side!==2&&ce!==(c.side===1))continue;let le=ce?-1:1,ue=(ie-I)/se,de=(P-te)/se,fe=(I-F)/se,pe=(N-P)/se,me=t*3,he=o*3,ge=s*3,_e=0,ve=0;if(S){this.origin.fromArray(g,me),this.ab.fromArray(g,he).sub(this.origin),this.ac.fromArray(g,ge).sub(this.origin);let e=this.ab.cross(this.ac).applyNormalMatrix(E);_e=e.dot(O),ve=e.dot(k)}for(let e=ae;e<=oe;e++){let r=ue*(ne+.5-P)+de*(e+.5-I),b=fe*(ne+.5-P)+pe*(e+.5-I);for(let w=ne;w<=re;w++,r+=ue,b+=fe){let E=1-r-b;if(r<-1e-5||b<-1e-5||E<-1e-5)continue;let O=e*n+w,k=r*y+b*D+E*j;if(k<M||k>ee||(!a||c.depthTest)&&k>=i[O]||((!a||c.depthWrite)&&(i[O]=k),!a))continue;let A=-1/k,N=-r*y*A,te=-b*D*A,P=1-N-te,ne,re,F;if(l){let e=N*l.array[t]+te*l.array[o]+P*l.array[s],n=N*g[me]+te*g[he]+P*g[ge],r=N*g[me+2]+te*g[he+2]+P*g[ge+2],i=m[0]*n+m[8]*r+m[12],a=m[2]*n+m[10]*r+m[14],c=wc(i*5+p*.4,a*34+p*.35)*.64+wc(i*9-p*.48,a*49-p*.8)*.36,u=Math.max(0,Math.min(1,(e-.015)/.26)),f=Math.max(0,1-e*28),h=.04+c*.09+f*c*.52+Math.max(0,c-.74)*2.7;ne=d.shallow.r*(1-u)+d.deep.r*u+d.sky.r*h,re=d.shallow.g*(1-u)+d.deep.g*u+d.sky.g*h,F=d.shallow.b*(1-u)+d.deep.b*u+d.sky.b*h}else if(ne=f.r,re=f.g,F=f.b,v&&(ne*=N*v[me]+te*v[he]+P*v[ge],re*=N*v[me+1]+te*v[he+1]+P*v[ge+1],F*=N*v[me+2]+te*v[he+2]+P*v[ge+2]),x){let t=Math.max(0,le*(S?_e:N*T[u+3]+te*T[h+3]+P*T[_+3]));C&&t>0&&(t*=this.visibility(w,e,A));let n=.5+.5*le*(S?ve:N*T[u+4]+te*T[h+4]+P*T[_+4]);ne*=this.ground.r*(1-n)+this.sky.r*n+this.sunColor.r*t,re*=this.ground.g*(1-n)+this.sky.g*n+this.sunColor.g*t,F*=this.ground.b*(1-n)+this.sky.b*n+this.sunColor.b*t}let ie=O*4,I=c.opacity;if(I<1&&a[ie+3]){let e=(1-I)*a[ie+3]/255,t=I+e;a[ie]=(Sc(ne)*I+a[ie]*e)/t,a[ie+1]=(Sc(re)*I+a[ie+1]*e)/t,a[ie+2]=(Sc(F)*I+a[ie+2]*e)/t,a[ie+3]=255*t}else a[ie]=Sc(ne),a[ie+1]=Sc(re),a[ie+2]=Sc(F),a[ie+3]=255*I}}}}},Dc=Math.PI*2,Oc=-.35,kc=e=>e-Dc*Math.round(e/Dc),Ac=e=>Math.max(0,Math.min(1,e)),jc=(e,t,n)=>e+(t-e)*n,Mc={tarde:{cielo:[`#ffc486`,`#ffe2a9`,`#ffdab3`,`#c3d4c6`,`#77bdc2`,`#458dad`,`#3d6796`],nubarron:`#cd8880`,nube:`#ffceb0`,borde:`#fff0c0`,halo:[`#fff8b6eb`,`#ffdb7f95`,`#ffc67339`,`#ffca8000`],lejos:`#c19796`,roca:[`#58577a`,`#766a87`,`#927e91`,`#ca8e80`,`#efac76`],nieve:[`#aea2bd`,`#d9b6b8`,`#ffd0a8`,`#ffe6bb`,`#fff8df`],bruma:`#ffcf97`,cerros:[`#958695`,`#766e80`,`#405a66`,`#233f4e`],ramas:[`#ba9990`,`#9f866f`,`#798365`,`#516951`],luz:`#ffda88`},dia:{cielo:[`#eaf5e3`,`#dcf5ed`,`#bde7ed`,`#86c9e6`,`#5db1d7`,`#398bbe`,`#2c659b`],nubarron:`#91b0cb`,nube:`#e1eff4`,borde:`#fffff6`,halo:[`#fffffbfa`,`#fffee8a6`,`#efffff47`,`#fbffff00`],lejos:`#9bbbcf`,roca:[`#405e7c`,`#567894`,`#738da1`,`#98a099`,`#b3ad9c`],nieve:[`#98b9d6`,`#bad3ed`,`#d6ecf9`,`#ebf8fe`,`#fffdf4`],bruma:`#d6f1ee`,cerros:[`#7ba2ae`,`#578897`,`#346e76`,`#1c5154`],ramas:[`#a0b6b2`,`#84a69c`,`#709481`,`#477f65`],luz:`#fff6ce`},noche:{cielo:[`#c891a8`,`#a282a9`,`#726e9f`,`#4b568f`,`#30447b`,`#192e5b`,`#0d193b`],nubarron:`#544978`,nube:`#8a83b1`,borde:`#d5bfdf`,halo:[`#fffbe5cc`,`#bfd7ff54`,`#b4cfff22`,`#c9e9ff00`],lejos:`#74759b`,roca:[`#202b4c`,`#2a3860`,`#414a72`,`#555787`,`#756993`],nieve:[`#536494`,`#7181aa`,`#92a3c4`,`#b1c6e9`,`#dcecf8`],bruma:`#a3abd4`,cerros:[`#525880`,`#343f68`,`#1f3156`,`#142341`],ramas:[`#737ba1`,`#596489`,`#394f76`,`#2c3b59`],luz:`#ffc679`}},Nc=class{az;cx;horizonte;fx;fy;radio;cy;sen;cos;constructor(e,t,n,r){e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements,a=e.projectionMatrix.elements;this.az=Math.atan2(-i[8],i[10]),this.sen=-i[9],this.cos=Math.max(1e-4,Math.hypot(i[8],i[10])),this.cx=t*(1-a[8])/2,this.cy=n*(1+a[9])/2+r,this.fx=t*a[0]/2,this.fy=n*a[5]/2,this.horizonte=this.cy+this.fy*this.sen/this.cos,this.radio=Math.atan(Math.max(this.cx,t-this.cx)/this.fx)+.055}punto(e,t){let n=e-this.az,r=Math.cos(n),i=1/Math.max(.012,r*this.cos+t*this.sen);return[this.cx+this.fx*Math.sin(n)*i,this.cy-this.fy*(t*this.cos-r*this.sen)*i]}};function Pc(e,t,n){e.beginPath();for(let[t,r]of n)e.lineTo(t,r);e.closePath(),e.fillStyle=t,e.fill()}var Fc=[[-760,80],[-610,126],[-565,110],[-540,135],[-512,145],[-493,117],[-461,98],[-440,102],[-412,86],[-392,94],[-361,72],[-343,78],[-328,93],[-319,91],[-293,116],[-287,113],[-278,136],[-266,128],[-251,149],[-245,138],[-237,158],[-230,162],[-225,145],[-219,157],[-215,175],[-210,160],[-204,164],[-199,149],[-195,156],[-189,137],[-180,133],[-171,118],[-164,120],[-154,104],[-136,98],[-126,104],[-115,97],[-96,114],[-78,129],[-70,148],[-62,146],[-59,154],[-46,156],[-40,150],[-34,149],[-27,138],[-15,143],[-9,130],[7,122],[36,94],[84,106],[144,128],[280,79]],Ic=[[-745,101],[-571,122],[-460,89],[-401,103],[-356,96],[-310,82],[-289,84],[-272,73],[-254,78],[-217,70],[-192,86],[-178,90],[-164,104],[-152,111],[-130,118],[-115,133],[-103,138],[-89,139],[-74,133],[-56,130],[-43,132],[-33,143],[-19,154],[1,152],[31,143],[58,134],[88,116],[121,122],[221,93]];function Lc(e,t,n){let r=kc(e)*1e3,i=t[t.length-1][0];if(r<t[0][0]||r>i)return n;let a=1;for(;r>t[a][0];)a++;let[o,s]=t[a-1],[c,l]=t[a],u=Ac(Math.min(r-t[0][0],i-r)/85);return jc(n,jc(s,l,(r-o)/(c-o))/1e3,u)}function Rc(e,t,n,r,i,a){let o=Mc[i],s=e.createLinearGradient(0,t.horizonte,0,t.horizonte-t.fy*.39),c=[0,.12,.23,.375,.51,.72,1];o.cielo.forEach((e,t)=>s.addColorStop(c[t],e)),e.fillStyle=s,e.fillRect(0,0,n,r);let l=i===`noche`;if(l){let n=ee(8757);e.fillStyle=`#fdfff9`;for(let r=0;r<3810;r++){let r=Dc*n(),i=.08+n()*.55,a=n();if(Math.abs(kc(r-t.az))>t.radio)continue;let[o,s]=t.punto(r,i);e.globalAlpha=.2+.72*a;let c=.42+a*a*1.08;e.fillRect(o,s,c,c),a>.978&&(e.globalAlpha=.35,e.fillRect(o-1.6,s+.45,4.5,.57),e.fillRect(o+.45,s-1.6,.57,4.5))}e.globalAlpha=1}let u=i===`tarde`?a===`lacar`?.138:.123:.143,[d,f]=t.punto(Oc,u),p=t.fy*(l?.012:.017);if(Math.abs(kc(Oc-t.az))<t.radio+.28){let i=e.createRadialGradient(d,f,p*.7,d,f,t.fy*.218);o.halo.forEach((e,t)=>i.addColorStop([0,.16,.45,1][t],e)),e.fillStyle=i,e.fillRect(0,0,n,r),e.fillStyle=l?`#fff4cb`:`#ffffea`,e.beginPath(),e.arc(d,f,p,0,Dc),e.fill()}let m=ee(a===`bariloche`?347687:79047),h=[[-.48,.178,.11,.008],[-.394,.184,.084,.004],[-.32,.102,.052,.004],[-.19,.206,.115,.006],[-.125,.21,.079,.005],[-.061,.184,.09,.012],[.013,.19,.078,.006],[-.255,.118,.082,.003]];for(let n=0;n<155;n++){let[r,i,a,s]=h[n]??[m()*Dc,.093+m()*.29,.03+m()*.12,.003+m()**2*.019];if(Math.abs(kc(r-t.az))>t.radio+a||t.punto(r,i-s)[1]<-2*s*t.fy||n>=h.length&&Math.abs(kc(r-Oc))<a+.02&&Math.abs(i-u)<.041)continue;let c=(r,i,a,o,s,c)=>{let u=[],d=[];for(let e=-16;e<=16;e++){let s=e/16,c=(1-s*s)*(.72+.21*Math.sin(n+s*5)+.18*Math.sin(n*2.39+s*13)+.11*Math.sin(n+s*28));u.push(t.punto(r+a*s,i+o*c)),d.push(t.punto(r+a*s,i-o*c*.32))}e.globalAlpha=c*(l?.47:1),Pc(e,s,u.concat(d.reverse()))};c(r,i,a,s,o.nubarron,.37),c(r+a*.08,i+s*.35,a*.82,s*.76,o.nube,.79),c(r-a*.08,i-s*.24,a*.84,s*.25,o.borde,.85)}e.globalAlpha=1}function zc(e,t,n,r){let i=Mc[n],a=r===`lacar`,o=Dc/2400,s=[];for(let e=Math.floor((t.az-t.radio-.09)/o);e<=Math.ceil((t.az+t.radio+.09)/o);e++){let n=e*o,r=kc(n),i=(e,t)=>dn(r*e,t,4567)-.5,c=.07+.021*Math.sin(9*n)+.018*Math.cos(23*n)+.009*Math.cos(41*n)+.007*Math.sin(87*n),l=Lc(n,a?Ic:Fc,c)*.92+(i(115,1)*.009+i(414,5)*.006)*(a?.51:1),u=.023*Math.sin(27*n)+.014*Math.cos(67*n)+.003*i(177,9),d=l*(.61+.11*Math.sin(53*n)+i(90,4)*.13),f=Ac((l-(a?.097:.087)+i(80,9)*.021)*28)*(.12+.47*(i(103,8)+.5)+.41*(i(298,6)+.5)),p=[n+u,d],m=[n,l],h=[n+u*1.73,-.007],g=t.punto(n,.082+.017*Math.sin(31*n)+.006*Math.cos(101*n)+.006*i(155,2));s.push({a:n,t:l,nieve:f,lejos:g,cima:t.punto(...m),linea:m,medio:t.punto(...p),pie:t.punto(...h),ruido:i(330,13)})}for(let[e,t]of[[`medio`,5],[`pie`,10]])for(let n=0;n<s.length;n++){let r=Math.round(s[n].a/o),i=Math.round(r/t)*t-r+n;i>=0&&i<s.length&&(s[n][e]=s[i][e])}for(let e of s)e.linea=[jc(e.cima[0],e.medio[0],e.nieve),jc(e.cima[1],e.medio[1],e.nieve)];let c=(n,r)=>{let i=t.horizonte+3;Pc(e,r,[...n,[n[n.length-1][0],i],[n[0][0],i]])};c(s.map(e=>e.lejos),i.lejos),c(s.map(e=>e.cima),i.roca[1]);let l=(e,t)=>e[Math.round(4*Ac(t))];e.save(),e.lineJoin=`round`,e.lineWidth=.85;for(let n=1;n<s.length;n++){let r=s[n-1],a=s[n];if(Math.abs(r.a-t.az)>t.radio+.038)continue;let c=Math.tanh(18*Math.sin(r.a-Oc)),u=(a.t-r.t)/o,d=(s[Math.min(n+5,s.length-1)].t-s[Math.max(n-6,0)].t)/(o*11),f=.48+c*(.19*Math.tanh(u)+.26*Math.tanh(d))+r.ruido*.55;if(Pc(e,l(i.roca,f-.08),[r.cima,a.cima,a.medio,r.medio]),Pc(e,l(i.roca,f*.66),[r.medio,a.medio,a.pie,r.pie]),r.linea[1]!==r.cima[1]||a.linea[1]!==a.cima[1]){let t=l(i.nieve,f);if(Pc(e,t,[r.cima,a.cima,a.linea,r.linea]),e.strokeStyle=t,e.stroke(),r.ruido>.09){let t=[jc(r.cima[0],r.medio[0],.87),jc(r.cima[1],r.medio[1],.87)];Pc(e,l(i.nieve,f-.15),[r.linea,a.linea,t])}}}e.restore();for(let n of s){if(n.t<.074||Math.abs(n.a-t.az)>t.radio+.024)continue;let r=t.fy*o,a=n.ruido>0?1:-1;for(let t=0;t<3;t++){let o=Ac(.23+.29*t+n.ruido*.37),s=jc(n.cima[0],n.medio[0],o),c=jc(n.cima[1],n.medio[1],o),l=jc(n.cima[0],n.medio[0],o+.23),u=jc(n.cima[1],n.medio[1],o+.21);e.globalAlpha=.5,Pc(e,n.nieve>o&&n.ruido>-.19?i.nieve[4]:i.roca[0],[[s,c],[s+r*.67*a,c+r*.64],[l,u]]),n.ruido>.12&&(e.globalAlpha=.38,Pc(e,i.nieve[3],[[s,c+r*.5],[l+r*.43,u],[l+r*1.2,u+r*2.1]]))}}e.globalAlpha=1;let u=e.createLinearGradient(0,t.horizonte,0,t.horizonte-.162*t.fy);u.addColorStop(0,i.bruma+`eb`),u.addColorStop(.52,i.bruma+`4a`),u.addColorStop(1,i.bruma+`00`),e.fillStyle=u,e.fillRect(0,0,t.cx*2+t.fx,t.horizonte+2)}var Bc=[[[-680,133],[-499,156],[-420,131],[-383,124],[-332,101],[-282,95],[-227,63],[-177,76],[-139,72],[-89,84],[25,119],[99,169],[322,79]],[[-591,125],[-465,149],[-415,123],[-355,90],[-320,87],[-276,56],[-232,52],[-187,35],[-114,42],[-43,73],[4,111],[56,123],[190,66]],[[-620,196],[-461,156],[-392,103],[-339,85],[-301,52],[-263,38],[-210,21],[-137,25],[-76,43],[-41,59],[22,95],[116,127],[256,51]],[[-691,93],[-520,171],[-435,111],[-398,87],[-385,66],[-345,45],[-324,32],[-280,12],[-208,8],[-120,11],[-59,25],[-35,46],[30,78],[180,83]]],Vc=[[-627,69],[-506,94],[-436,89],[-369,55],[-322,58],[-285,71],[-259,75],[-223,72],[-169,54],[-121,38],[-62,33],[10,50],[121,72]];function Hc(e,t,n){if(Math.abs(kc(-.282-t.az))>t.radio+.08)return;let r=Mc[n],i=r.cerros[2],a=e=>t.punto(jc(-.26,-.378,e),.079-.037*e-.0017*Math.sin(e*3*Math.PI)),o=t.fy*.0031;e.save(),e.globalAlpha=.79,e.strokeStyle=i,e.lineWidth=Math.max(.54,.17*o),e.beginPath();for(let t=0;t<=32;t++)e.lineTo(...a(t/32));e.stroke();let[s,c]=a(0);e.fillStyle=i,e.fillRect(s-o*1.57,c-o*.57,o*3.14,o*1.97),e.fillStyle=r.luz,e.fillRect(s-o*1.44,c-o*.28,o*2.88,o*.42),Pc(e,i,[[s-o*2,c-o*.52],[s,c-o*1.32],[s+o*2,c-o*.52]]);for(let t of[.12,.31,.49,.74,.91]){let[s,c]=a(t);e.fillStyle=i,e.fillRect(s-.08*o,c,.16*o,.81*o),e.fillStyle=n===`noche`?r.luz:`#a34139`,e.fillRect(s-.65*o,c+.64*o,o*1.3,o*1.15),e.fillStyle=n===`noche`?i:`#ffe7b8`,e.fillRect(s-.47*o,c+.77*o,o*.94,o*.38)}e.restore()}function Uc(e,t,n,r){if(r===`noche`)return;let i=n===`lacar`,a=i?-.231:-.14;if(!(Math.abs(kc(a-t.az))>t.radio+.06)){e.fillStyle=Mc[r].cerros[3],e.globalAlpha=.81;for(let[n,r,o]of[[0,0,1],[.016,.008,.76],[.025,.0015,.45],[-.017,.003,.52]].slice(0,i?4:2)){let[s,c]=t.punto(a+n,(i?.125:.154)+r),l=t.fy*.0057*o;e.beginPath(),e.moveTo(s-l,c-.39*l),e.quadraticCurveTo(s-.33*l,c-.44*l,s,c-.07*l),e.quadraticCurveTo(s+.42*l,c-.61*l,s+l,c-.36*l),e.quadraticCurveTo(s+.34*l,c-.34*l,s,c+.19*l),e.quadraticCurveTo(s-.53*l,c-.29*l,s-l,c-.39*l),e.fill()}e.globalAlpha=1}}function Wc(e,t,n,r){let i=Mc[n],a=r===`lacar`;for(let r=0;r<4;r++){let o=Dc/(r<2?960:2700),s=[],c=[],l=r*37+193;for(let e=Math.floor((t.az-t.radio)/o);e<=Math.ceil((t.az+t.radio)/o);e++){let n=e*o,i=kc(n),u=(e,t)=>dn(i*e,t,l),d=(.69+.19*Math.sin(15*n+4*r)+.14*Math.cos(42*n+r*2)+.067*Math.cos(97*n))*[.096,.068,.044,.024][r],f=(a?Lc(n,Bc[r],d):r===1?Lc(n,Vc,d):d)+.009*(u(81,2)-.5)+.004*(u(246,8)-.5),p=r<2?0:(3e-4+.005*u(912,1)**1.6)*(r===2?.7:1.32),m=t.punto(n,f);s.push(m),p&&s.push(t.punto(n+.54*o,f+p)),c.push({a:n,h:f,punto:m,luz:u(40,3),t:u(290,7)})}let u=t.horizonte+3;Pc(e,(a&&n!==`noche`?n===`dia`?[`#739baa`,`#578784`,`#306c62`,`#124646`]:[`#99848e`,`#737275`,`#36595c`,`#233e42`]:i.cerros)[r],[...s,[s[s.length-1][0],u],[s[0][0],u]]);let d=[];e.beginPath();for(let n=1;n<c.length;n++){let i=c[n],a=c[n-1];if(i.luz<.25)continue;let o=.011*Math.cos(44*i.a+l),s=t.punto(i.a+o,i.h*(.31+i.t*.49));if(e.moveTo(...a.punto),e.lineTo(...i.punto),e.lineTo(...s),e.closePath(),r>0&&i.t>.25)for(let n=1;n<5;n++){let a=dn(kc(i.a)*815,n,l),[s,c]=t.punto(i.a+o*a,i.h*(.97-.64*a)),u=t.fy*(57e-5+.0015*a);e.moveTo(s-u,c+u),e.lineTo(s,c-u*2.4),e.lineTo(s+u,c+u),e.closePath(),r===3&&n===1&&i.t>.66&&i.luz>.61&&d.push([s,c])}}e.globalAlpha=r>1?.25:.17,e.fillStyle=i.ramas[r],e.fill(),e.fillStyle=i.luz,e.globalAlpha=n===`noche`?.96:.38;let f=t.fy*.0019;for(let[t,n]of d)e.fillRect(t,n,f*.75,f*.47),e.fillRect(t+f*1.4,n+f*.15,f*.47,f*.32);if(e.globalAlpha=1,r<3){let n=e.createLinearGradient(0,t.horizonte,0,t.horizonte-.12*t.fy);n.addColorStop(0,i.bruma+(a?`93`:`60`)),n.addColorStop(1,i.bruma+`00`),e.fillStyle=n,e.fillRect(0,0,t.cx*2+t.fx,u)}if(r===1&&!a&&Hc(e,t,n),r===1&&Math.abs(kc(Oc-t.az))<t.radio+.12){let[r,a]=t.punto(Oc,.09),o=t.fy*.16,s=e.createRadialGradient(r,a,0,r,a,o);s.addColorStop(0,i.bruma+(n===`tarde`?`ad`:`50`)),s.addColorStop(1,i.bruma+`00`),e.fillStyle=s,e.fillRect(r-o,a-o,2*o,2*o)}}}var Gc=class{cache;key=``;draw(e,t,n,r,i,a=`bariloche`,o=0){let s=new Nc(t,n,r,o);if(e.fillStyle=Mc[i].cerros[3],e.fillRect(0,Math.max(0,s.horizonte),n+1,r+1),s.horizonte<=0)return;let c=Math.min(2.5,e.getTransform().a),l=Math.min(r,s.horizonte+2),u=[n,r,c,s.az,s.cx,s.fx,s.fy,s.horizonte,s.cy].map(e=>e.toFixed(6)).join(`/`)+i+a,d=this.cache??=document.createElement(`canvas`);if(this.key!==u){let e=Math.ceil(n*c),t=Math.max(1,Math.ceil(Math.min(r,Math.max(r*.46,s.horizonte+2))*c));d.width!==e&&(d.width=e),d.height!==t&&(d.height=t);let o=d.getContext(`2d`,{alpha:!1});o.setTransform(c,0,0,c,0,0),o.save(),o.beginPath(),o.rect(0,0,n+1,l+1),o.clip(),Rc(o,s,n+1,l+1,i,a),zc(o,s,i,a),Wc(o,s,i,a),Uc(o,s,a,i),o.restore(),this.key=u}e.drawImage(d,0,0,d.width,l*c,0,0,d.width/c,l)}},Kc=2*Math.PI,qc=()=>document.createElement(`canvas`);function Jc(e,t,n){let r=qc(),i=ee(553);r.width=r.height=174;let a=r.getContext(`2d`),o=a.createImageData(174,174);for(let e=0;e<o.data.length;e+=4){let t=i()+i()-1;o.data[e]=o.data[e+1]=o.data[e+2]=t<0?44:255,o.data[e+3]=Math.abs(t)*24}a.putImageData(o,0,0);for(let e=0;e<148;e++)a.fillStyle=e%2?`#4329120f`:`#fffcea24`,a.fillRect(i()*174,i()*174,i()**2*4+.35,i()+.3);e.fillStyle=e.createPattern(r,`repeat`),e.fillRect(0,0,t,n)}function Yc(e,t,n,r){let i=Math.max(5,Math.min(t,n)/96),a=Math.ceil(t/i)+1,o=Math.ceil(n/i)+1,s=new Float32Array(a*o);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=t/36,r=e/36;s[e*a+t]=19*fe(n+.45*fe(n*1.9,r*1.9,11),r+.48*fe(n*1.9,r*1.9,17),132,4)}e.save();let c=Math.min(t,n),l=e.createRadialGradient(t*.5,n*.46,c*.12,t*.5,n*.46,c*.66);l.addColorStop(0,r+`00`),l.addColorStop(.58,r+`1a`),l.addColorStop(1,r+`4d`),e.lineCap=`round`,e.strokeStyle=l;for(let t=1;t<19;t++){e.beginPath(),e.lineWidth=t%4==0?1.15:.65;for(let n=0;n<o-1;n++)for(let r=0;r<a-1;r++){let o=n*a+r,c=s[o],l=s[o+1],u=s[o+a+1],d=s[o+a];if(Math.min(c,l,u,d)>=t||Math.max(c,l,u,d)<t)continue;let f=!1,p=(t,a)=>{let o=(r+t)*i,s=(n+a)*i;f?e.lineTo(o,s):e.moveTo(o,s),f=!f};c<t!=l<t&&p((t-c)/(l-c),0),l<t!=u<t&&p(1,(t-l)/(u-l)),u<t!=d<t&&p((t-d)/(u-d),1),d<t!=c<t&&p(0,(t-c)/(d-c))}e.stroke()}e.restore()}function Xc(e,t,n,r,i){let a=r===`noche`,o=i===`lacar`,s=a?[`#47485a`,`#353a46`,`#282f36`,`#191f22`]:o?[`#fff0ca`,`#edd7ad`,`#dabc91`,`#c09c74`]:r===`dia`?[`#f5f2d8`,`#dce2c6`,`#b6c7a9`,`#92ab8e`]:[`#fff1ca`,`#e7dfb6`,`#c1c5a0`,`#98a27e`],c=a?`#aea782`:o?`#93632e`:`#65784f`,l=e.createLinearGradient(0,0,t*.34,n);l.addColorStop(0,s[2]),l.addColorStop(1,s[3]),e.fillStyle=l,e.fillRect(0,0,t,n),e.save(),e.scale(t,n);let u=e.createRadialGradient(.36,.35,.03,.47,.45,.63);u.addColorStop(0,s[0]),u.addColorStop(.45,s[1]+`e6`),u.addColorStop(1,s[1]+`00`),e.fillStyle=u,e.fillRect(0,0,1,1),e.restore(),Yc(e,t,n,c),Jc(e,t,n)}function Zc(e,t,n){let r=e.width=2048,i=e.height=384,a=e.getContext(`2d`),o=ee(1224),s=t===`noche`?[`#253047`,`#293a46`,`#414754`,`#434754`,`#c0b78f`]:n===`lacar`?[`#413934`,`#814b30`,`#c28743`,`#f9c27d`,`#ffe48d`]:t===`dia`?[`#244533`,`#548049`,`#a4b952`,`#d8d889`,`#ffefb3`]:[`#294439`,`#566b38`,`#b2ad54`,`#e7ce7c`,`#ffe497`];for(let e=0;e<3;e++){let t=t=>{let n=t/r*Kc;return 60+e*35+10*Math.sin(n*3+e*3)+8*Math.cos(n*6+e*2)+Math.sin(n*14+11*e)*5};a.beginPath(),a.moveTo(0,i);for(let e=0;e<=r;e+=4)a.lineTo(e,t(e));a.lineTo(r,i);let n=a.createLinearGradient(0,58+35*e,0,104+54*e);if(n.addColorStop(0,s[e]),n.addColorStop(1,s[e+1]),a.fillStyle=n,a.fill(),e!==2)for(let n=-2;n<r+3;n+=2+o()*5){let r=t(n)+7+9*o(),i=(12+o()**2*27)*(1+e*.4),c=i*(.12+o()*.13),l=o()>.83;a.fillStyle=l?s[1]:s[0],a.beginPath(),a.moveTo(n,r-i),a.lineTo(n-c*.66,r-i*.41),a.lineTo(n-c*.44,r-i*.46),a.lineTo(n-c,r),a.lineTo(n+c,r),a.lineTo(n+c*.42,r-i*.43),a.lineTo(n+c*.71,r-i*.35),a.fill(),a.fillStyle=l?s[2]:s[1],a.beginPath(),a.moveTo(n-c,r),a.lineTo(n-c*.45,r-i*.46),a.lineTo(n-c*.64,r-i*.41),a.lineTo(n,r-i),a.lineTo(n-c*.22,r-i*.34),a.lineTo(n-c*.02,r-i*.42),a.fill()}}for(let e=0;e<5900;e++){let e=o()*r,t=120+o()**1.5*211;a.fillStyle=o()>.44?s[4]+`80`:s[2]+`83`,a.fillRect(e,t,1+o()*6,.5+o()*1.5)}let c=a.createLinearGradient(0,88,0,i);c.addColorStop(0,`#000`),c.addColorStop(.51,`#0006`),c.addColorStop(1,`#0000`),a.globalCompositeOperation=`destination-in`,a.fillStyle=c,a.fillRect(0,0,r,i),a.globalCompositeOperation=`source-over`}function Qc(e,t,n,r){if(!n.length)return;e.save(),e.beginPath();for(let r of n){let n=En(r,-.41),i=[];for(let e=0;e<6;e++){let r=(e+.5)*Kc/6,a=n.clone();a.x+=Math.cos(r)*2,a.z+=Math.sin(r)*2,i.push(t.project(a))}if(!i.some(e=>!e.visible)){e.moveTo(i[0].x,i[0].y);for(let t of i)e.lineTo(t.x,t.y);e.closePath()}}e.lineJoin=`round`,e.fillStyle=r?`#0b0c169f`:`#44311e48`,e.fill();let i=Cn(t.focal/t.distance,8,60);for(let[t,n]of[.14,.34,.62,1.02].entries())e.strokeStyle=(r?`#06070c`:`#39270d`)+[`20`,`17`,`0e`,`08`][t],e.lineWidth=n*i,e.stroke();e.restore()}var $c=class{ctx;sky=new Gc;paper=qc();hills=qc();palette=``;zona=`bariloche`;width=1;height=1;dirty=!1;constructor(e){this.ctx=e.getContext(`2d`)}resize(e,t){this.width=e,this.height=t;let n=Math.min(devicePixelRatio||1,2,Math.sqrt(19e5/(e*t)));for(let r of[this.ctx.canvas,this.paper])r.width=Math.ceil(e*n),r.height=Math.ceil(t*n),r.getContext(`2d`).setTransform(n,0,0,n,0,0);this.palette=``}compose(e,t,n=[],r=!1){let i=this.width,a=this.height,o=this.ctx;this.palette!==t+this.zona&&(Xc(this.paper.getContext(`2d`),i,a,t,this.zona),this.hills.width=1,this.palette=t+this.zona),o.drawImage(this.paper,0,0,i,a);let s=e.horizon;if(s>0){this.hills.width===1&&Zc(this.hills,t,this.zona),o.save(),o.beginPath(),o.rect(0,0,i,s+2),o.clip(),this.sky.draw(o,e.cam,i,a,t,this.zona),o.restore();let n=e.focal*Kc/(this.hills.width*5),r=i*(1-e.cam.projectionMatrix.elements[8])*.5,c=this.hills.width*n,l=r+e.yaw*e.focal,u=l-Math.ceil(l/c)*c,d=s-85*n;o.globalAlpha=Cn(s/(a*.1),0,1);for(let e=u;e<i;e+=c)o.drawImage(this.hills,e,d,c+.3,this.hills.height*n);o.globalAlpha=1}r&&(o.save(),o.fillStyle=t===`noche`?`#90bee91c`:`#dff4ff7a`,o.fillRect(0,0,i,a),o.restore()),Qc(o,e,n,t===`noche`),this.dirty=!0}draw(e,t){let n=this.dirty;return this.dirty=!1,n}},el=Math.PI*2,tl=e=>Math.max(0,Math.min(1,e)),nl=e=>Te(e.q,e.r,2);function rl(e){let t=[...e.cells.values()].map(e=>{let[t,n]=nl(e.cell);return{x:t,z:n,monte:e.def.kind===`monte`}}),n=-1/0,r={yaw:0,x:0,z:0,ancho:0,fondo:0};for(let e=0;e<24;e++){let i=.17+e*el/24,a=Math.cos(i),o=Math.sin(i),s=t.map(e=>a*e.x-o*e.z),c=t.map(e=>o*e.x+a*e.z),l=Math.max(...s)-Math.min(...s)+4,u=Math.max(...c)-Math.min(...c)+4,d=(Math.max(...s)+Math.min(...s))/2,f=(Math.max(...c)+Math.min(...c))/2,p=c.filter((e,n)=>t[n].monte),m=p.reduce((e,t)=>e+(f-t)/u,0)/(p.length||1)*.85-Math.abs(Math.log(l/u/1.47));m<=n||(n=m,r={yaw:i,x:a*d+o*f,z:-o*d+a*f,ancho:l,fondo:u})}return r}function il(e,t,n,r){let{yaw:i,x:a,z:o,ancho:s,fondo:c}=rl(t),l=Math.max(.57,Math.min(.8,s/c*.5)),u=Math.max(s,c)*1.9,d=new de(24,n/r,.1,u*6);d.position.set(a+u*Math.cos(l)*Math.sin(i),.4+u*Math.sin(l),o+u*Math.cos(l)*Math.cos(i)),d.lookAt(a,.4,o),d.updateMatrixWorld(),e.updateMatrixWorld();let f=new De().multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),p=new De,m=new U,h=1/0,g=-1/0,_=1/0,v=-1/0;if(e.traverseVisible(e=>{if(!(e instanceof T))return;let t=e.geometry.getAttribute(`position`);p.multiplyMatrices(f,e.matrixWorld);for(let e=0;e<t.count;e++)m.fromBufferAttribute(t,e).applyMatrix4(p),h=Math.min(h,m.x),g=Math.max(g,m.x),_=Math.min(_,m.y),v=Math.max(v,m.y)}),h<g&&_<v){d.zoom=Math.min(1.64/(g-h),1.17/(v-_));let e=(h+g)*d.zoom*.25,t=(_+v)*d.zoom*.25;d.setViewOffset(n,r,e*n,(-.105-t)*r,n,r)}return d}var al=e=>e.position.y/e.zoom>112;function ol(e,t){if(al(t)){let t=new Map;for(let{cell:n}of e.cells.values())for(let r of cl){let i=j(n,r);e.get(i)||t.set(Oe(i.q,i.r),i)}return[...t.values()]}let n=[],r=[];for(let e of[-1,1])for(let i of[-1,1]){let a=new U(e,i,.5).unproject(t).sub(t.position),o=a.multiplyScalar((-1-t.position.y)/a.y).add(t.position),s=-o.z/3;n.push(s),r.push(o.x/(2*Math.sqrt(3))-s/2)}let i=[],a=new U;for(let o=Math.floor(Math.min(...n))-1;o<=Math.ceil(Math.max(...n))+1;o++)for(let n=Math.floor(Math.min(...r))-1;n<=Math.ceil(Math.max(...r))+1;n++){if(e.cells.has(Oe(n,o)))continue;let[r,s]=Te(n,o,2);a.set(r,0,s).project(t),Math.abs(a.x)<1.35&&Math.abs(a.y)<1.5&&i.push({q:n,r:o})}return i}var sl=-.47,cl=[0,1,2,3,4,5];function ll(e,t,n,r,i,a,o){let[s,c]=Fn(n),l=i===`agua`,u=r.def.kind===`lago`,d=l&&!u?Sn(r):void 0,f=a?11848639:9164476,p=a?9874864:8422485,m=l?u?.25:Nn(e,t,0):ir,h=l?1.38:1.06,g=dn(e+s,t+c,912)*el,_=(n,r,i)=>[e+s*(or-n)+c*r,i,t+c*(or-n)-s*r],v=e=>{let t=e*h,n=tl(e/(l?.43:.97)),r=n*n*(3-2*n),i=Math.sin(Math.PI*e)**2*Math.sin(g+4*e)*(l?.075:.052),a=Math.sqrt(Math.max(0,1-((e-.59)/.41)**2)),o=(.33+.04*Math.sin(g+11*e))*a,s=.98*(1-t/or)-Math.abs(i),c=Math.max(m*(1-r*.27)*tl(2-2*e),o),f=l?Math.min(c,s-.027):m*(1-.16*e);return{ancho:f,perfil:(e,n=0)=>{let a=_(t,i+e,0),o=d&&r<1?In(d,a[0],a[2]).h+.012:u?jn:.045;return a[1]=o+r*(-.44399999999999995-o)+n,a},borde:e=>_(t,i+e*Math.min(s,f+.1+.31*(1-r)),-.482)}},y=v(0);for(let e=1;e<=16;e++){let t=v(e/16),n=(e,n,r,i=r)=>o(r,y.perfil(e*y.ancho),y.perfil(n*y.ancho),t.perfil(n*t.ancho),t.perfil(e*t.ancho),i);for(let e of[-1,1]){let n=y.borde(e),r=t.borde(e),i=y.perfil(e*y.ancho),a=t.perfil(e*t.ancho),s=l?13085820:9989702;e<0?o(p,n,i,a,r,s):o(s,i,n,r,a,p)}if(l){let r=e<4?u?1212065:1080496:e<7?2200225:a?7380136:2457477;if(n(-1,-.42,f,r),n(-.42,.42,r),n(.42,1,r,f),(e===5||e===10)&&o(13037284,y.perfil(-.13,.007),y.perfil(.08,.007),t.perfil(.13,.007)),e>7&&e<13){let n=y.ancho*(g<Math.PI?-1:1),r=.068+.12*Math.abs(Math.sin(e*2.3+g));o(a?13219220:9864502,y.perfil(n-.028),y.perfil(n+.028),t.perfil(n+.04,r))}}else{n(-1,-.8,Mn);for(let[t,r,i]of _n)n(t,r,i??(e<4?rr[0]:15054710));n(.8,1,Mn)}y=t}if(l)return;let b=(e,t,n,r,i)=>{let a=(t,r)=>_(h+(t<2?-.023:.023),e+(t===1||t===2?n:-n),sl+r);for(let e=0;e<4;e++){let n=(e+1)%4;o(i,a(e,t),a(n,t),a(n,r),a(e,r))}o(13868903,a(0,r),a(1,r),a(2,r),a(3,r))};for(let e of[-1,1])b(e*.189,-.02,.031,.345,6636590);for(let e of[.097,.223])b(0,e,.16,e+.047,10117174);let x=(e,t)=>_(h-.025,e,sl+t);o(13536337,x(-.16,.097),x(.16,.223),x(.16,.264),x(-.16,.138))}function ul(e,t,n,r){let i=ee(391);function a(t,n){let r=t+(i()-.5)*.55,a=n+(i()-.5)*.55,o=new U(2.3*r/60-1.15,1.15-2.3*a/40,.5).unproject(e).sub(e.position),s=o.multiplyScalar((sl-e.position.y)/o.y).add(e.position);return[s.x,-.5499999999999999-dn(t/6,n/6,381)*1.25,s.z]}let o=new G,s=Array.from({length:61},(e,t)=>a(t,0));for(let e=1;e<=40;e++){let c=Array.from({length:61},(t,n)=>a(n,e));for(let a=0;a<60;a++){let l=.72*dn(a/6,e/6,517)+.28*dn(a/2,e/2,82);r(o.copy(t).lerp(n,l).multiplyScalar(.84).getHex(),s[a],c[a],c[a+1]),r(o.multiplyScalar(.96+.08*i()).getHex(),s[a],c[a+1],s[a+1])}s=c}}function dl(e,t,n,r){let i=new G(r?11255236:n===`lacar`?11707238:10990451),a=new G(r?7903145:n===`lacar`?6846032:5404247),o=[],s=[],c=new G,l=(e,t)=>{o.push(...e),s.push(c.r*t,c.g*t,c.b*t)},u=(e,t,n,r,i,a=e)=>{for(let o of i?[t,n,r,t,r,i]:[t,n,r])c.setHex(o===n||o===r?a:e),l(o,1)},d=al(t);d&&ul(t,i,a,u);let f=d?[]:[...e.cells.values()].map(e=>nl(e.cell)),p=(e,t)=>{if(d)return 0;let n=64;for(let[r,i]of f)n=Math.min(n,(e-r)**2+(t-i)**2);return tl((Math.sqrt(n)-2)/6)};function m(e,t){let n=dn(e*.11,t*.11,381);return sl+p(e,t)*(n*n*2.1+dn(e*.36,t*.36,438)*.37)}let h=ol(e,t),g=Math.min(1,320/h.length);for(let t of h){let[o,s]=nl(t),d=cl.map(n=>e.get(j(t,n))),f=new Set;for(let[e,t]of d.entries()){if(!t||!ae(vt(t)))continue;let n=re(t,(e+3)%6);n&&(ll(o,s,e,t,n,r,u),f.add((e+5)%6))}let h=f.size?sl:m(o,s),_=ee(Math.imul(t.q+377,56341)^Math.imul(t.r,19773)),v=d.some(e=>e?.def.kind===`lago`),y=dn(o*.135,s*.135,517),b=v?.08:tl((y-.28)*2.2);c.copy(i).lerp(a,v?.15:y);let x=Array.from({length:6},(e,t)=>{let[n,r]=gn(t);return[o+n,m(o+n,s+r),s+r]}),S=.84+.16*_();for(let e=0;e<6;e++){let t=x[e],n=x[(e+1)%6];l([o,h,s],S);for(let e of[t,n])l(e,S*(.74+.19*p(e[0],e[2])))}let C=Math.round(b*(6+9*_())*g);for(let e=0;e<C;e++){let e=Math.floor(_()*6);if(f.has(e))continue;let t=x[e],a=x[(e+1)%6],u=.88*Math.sqrt(_()),d=_(),m=(e,n)=>n+u*(t[e]*d+a[e]*(1-d)-n),g=m(0,o),v=m(1,h)-.03,y=m(2,s),b=_()<.64,S=(.54+.96*_())*(.45+.55*p(g,y)),C=S*(b?.23:.37);c.setHex(b?3235404:n===`lacar`?10904381:5535821),r&&c.lerp(i,.42);let w=_()*el;if(b)for(let e=0;e<2;e++){let t=[g+C*.13,v+S*(.72+.28*e),y],n=t=>{let n=w+t*el/5,r=C*(1-.24*e);return[g+r*Math.cos(n),v+S*(.02+e*.34),y-r*Math.sin(n)]};for(let e=0;e<5;e++)l(n(e),.62),l(n(e+1),.62),l(t,1.48)}else{let e=[g+C*.24,v+S*.95,y],t=[g,v,y],n=e=>{let t=w+e*el/5;return[g+C*Math.cos(t),v+S*.48,y-C*Math.sin(t)]};for(let r=0;r<5;r++){let i=n(r),a=n(r+1);l(i,.81),l(a,.81),l(e,1.23),l(a,.81),l(i,.81),l(t,.32)}}}}let _=new qt;_.setAttribute(`position`,new an(o,3)),_.setAttribute(`color`,new an(s,3)),_.computeVertexNormals();let v=new T(_,new N({vertexColors:!0,side:2}));return v.receiveShadow=v.castShadow=!0,v}function fl(e,t,n,r,i,a=[],o=!1,s,c=0){let l=1200,u=()=>document.createElement(`canvas`),d=u(),f=u(),p=u(),m=new An;m.setCells(a),m.home(),m.resize(l,782),m.update();let h=new $c(d);h.zona=t,h.resize(l,782);let g=new Ec(f);if(g.setSize(l,782),s?.cells.size){let r=il(e,s,l,782),i=dl(s,r,t,o);e.add(i);try{g.render(e,r)}finally{i.removeFromParent(),i.material.dispose(),i.geometry.dispose()}let a=f.getContext(`2d`);a.save();let c=a.createLinearGradient(0,203,0,267);c.addColorStop(0,n===`noche`?`#34394e`:n===`dia`?`#9eae99`:`#d0b99b`),c.addColorStop(1,`transparent`),a.fillStyle=c,a.fillRect(0,0,l,782);let u=a.createLinearGradient(0,189,0,242);u.addColorStop(0,`#0000`),u.addColorStop(1,`#000`),a.globalCompositeOperation=`destination-in`,a.fillStyle=u,a.fillRect(0,0,l,782),a.globalCompositeOperation=`source-atop`,a.scale(1,.64);let d=a.createRadialGradient(l/2,718,417,l/2,718,790);d.addColorStop(0,`transparent`),d.addColorStop(1,`#1235367a`),a.fillStyle=d,a.fillRect(0,0,l,782/.64),a.restore()}else g.render(e,m.cam);h.compose(m,n,s?[]:a,o),h.draw(0,!1),p.width=1256,p.height=957;let _=p.getContext(`2d`);_.fillStyle=`#fff2d6`,_.fillRect(0,0,p.width,p.height),_.drawImage(d,28,28,l,782),_.drawImage(f,28,28,l,782),_.fillStyle=`#153b40`,_.font=`600 69px Caslon, Georgia, serif`,_.fillText(r,48,886,855),_.font=`600 24px DM, sans-serif`,_.fillText(i.toUpperCase(),51,928,855),_.translate(1100,810),_.rotate(-.19),_.fillStyle=`#fff2d6`,_.beginPath(),_.arc(0,0,107,0,Math.PI*2),_.fill(),_.strokeStyle=_.fillStyle=`#a94d34`,_.lineWidth=5;for(let e of[96,87])_.beginPath(),_.arc(0,0,e,0,Math.PI*2),_.stroke(),_.lineWidth=2;_.lineJoin=`round`,_.lineWidth=4,_.beginPath(),_.moveTo(-67,8);for(let[e,t]of[[-26,-44],[2,-7],[26,-33],[64,8],[-67,8]])_.lineTo(e,t);_.stroke(),_.beginPath(),_.arc(7,-47,9,0,Math.PI*2),_.fill(),_.textAlign=`center`,_.font=`800 21px DM, sans-serif`,_.fillText(`PARAJES`,0,38,148),_.lineWidth=2;for(let e=0;e<3;e++){_.beginPath();for(let t=0;t<10;t++){let n=t*Math.PI/5,r=t%2==0?10:4.5;_.lineTo((e-1)*27+r*Math.sin(n),56-r*Math.cos(n))}_.closePath(),e<c&&_.fill(),_.stroke()}return p.toDataURL(`image/jpeg`,.96)}var pl=e=>Cn(e,0,1),ml=e=>e*e*(3-2*e);function hl(e,t,n=!1){let r=pl(t/235),i=(1-r)**3;return n?(e.position.y=.52*i,r<1):(e.position.y=.54-.35*i+.065*Math.sin(r*Math.PI),e.rotation.z=.052*i,e.rotation.x=-.065*i,e.scale.setScalar(.958-.12*i),r<1)}var gl=class{partes=[];bosque;inicio=0;altura=0;gesto=`colocar`;brisa(e,t){this.partes.length||(this.iniciar([e],t,`brisa`),this.bosque||this.terminar())}iniciar(e,t,n,r=.54){this.terminar(),this.inicio=t,this.altura=r,this.gesto=n,this.partes=e.map(e=>({obj:e,y:e.position.y}));for(let t of e)t.traverse(e=>{if(!(e instanceof T))return;let t=e.geometry.userData.arboles;if(!t?.length)return;let n=e.geometry.getAttribute(`position`);this.bosque={arboles:t,pos:n,base:n.array.slice()}})}terminar(){for(let{obj:e,y:t}of this.partes)e.position.y=t;if(this.bosque){let{pos:e,base:t}=this.bosque;e.array.set(t),e.needsUpdate=!0}this.partes=[],this.bosque=void 0}tick(e){if(!this.partes.length)return!1;let t=Math.max(0,e-this.inicio);if(t>=(this.bosque?860:395))return this.terminar(),!0;let n=this.gesto===`confirmar`,r=pl(t/(n?92:175)),i=Math.max(0,t-(n?92:175)),a=Math.exp(-i/66),o=this.gesto===`brisa`?0:n?-.112*ml(r)*Math.cos(i*.038)*a:this.altura*(1-r*r)+.086*Math.sin(i*.036)*a;for(let{obj:e,y:t}of this.partes)e.position.y=t+o;if(this.bosque){let{pos:e,base:r,arboles:i}=this.bosque;for(let{inicio:a,fin:o,x:s,y:c,z:l}of i){let i=Math.max(0,t-44*(s+1.9)-24*(l+1.9)),u=pl(i/375),d=this.gesto===`colocar`?.45+.55*ml(u)+.13*Math.sin(u*Math.PI)**2:1,f=pl(i/610),p=this.gesto===`brisa`?.058*Math.sin(2*Math.PI*f)*Math.sin(Math.PI*f):(n?.105:.071)*Math.sin(3*Math.PI*f)*(1-f)**2*2.1,m=Math.cos(p)*d,h=Math.sin(p)*d;for(let t=a*3;t<o*3;t+=3){let n=r[t]-s,i=r[t+1]-c;e.array[t]=s+m*n-h*i,e.array[t+1]=c+h*n+m*i,e.array[t+2]=l+d*(r[t+2]-l)}}e.needsUpdate=!0}return!0}};function _l(e){let t=Math.max(10,...e),n=e.filter(e=>e===t).length;return t>10&&n<=4&&n<e.length?t:1/0}function vl(e,t,n,r,i){let a=e.area,o=Cn(e.focal/e.distance/22,.56,1),s=[],c=e=>{let t=e.radio+2;e.x=Cn(e.x,a.left+t,a.right-t),e.y=Cn(e.y,a.top+t,a.bottom-t)};for(let l of t){let t=e.project(En(l,bn)),{x:u,y:d}=t;if(!t.visible||u<a.left-18||u>a.right+18||d<a.top-18||d>a.bottom+18)continue;let f=r&&l.q===0&&l.r===0,p=n.get(Oe(l.q,l.r))??10,m=l.q===i?.q&&l.r===i.r,h={cell:l,ancla:t,x:u,y:d,radio:f?20:p>10?Math.max(12,16*o):Math.max(p<10?10:9,12*o),puntos:p,central:f,elegida:m};c(h),s.push(h)}let l=s.map(()=>({x:0,y:0,n:0}));for(let e=0;e<48;e++){let e=!1;for(let t=1;t<s.length;t++){let n=s[t];for(let r=0;r<t;r++){let i=s[r],a=n.radio+i.radio+5,o=n.x-i.x,c=n.y-i.y;if(Math.abs(o)>=a||Math.abs(c)>=a)continue;let u=Math.sqrt(o*o+c*c);if(u>=a-.1)continue;let d=(a-u)*.56,f=u?d*o/u:d,p=u?d*c/u:0;l[t].x+=f,l[t].y+=p,l[t].n++,l[r].x-=f,l[r].y-=p,l[r].n++,e=!0}}if(!e)break;for(let e=0;e<s.length;e++){let t=l[e];if(!t.n)continue;let n=s[e],r=Math.max(1,Math.sqrt(t.n/3));n.x+=t.x/r,n.y+=t.y/r,c(n),t.x=t.y=t.n=0}}return s}function yl(e,t){let n,r=484;for(let i of e){let e=(i.x-t.x)**2+(i.y-t.y)**2;e<r&&(n=i,r=e)}return n}function bl(e,t,n,r){let{left:i,right:a,top:o,bottom:s}=e.area,c=e.project(En(n,bn)),l=Cn(1.95*e.focal/e.distance,25,157)+r/2+9,u=Cn(1.8*Math.sin(e.tilt)*e.focal/e.distance+17,36,134),d=(e,c)=>{let l=Cn(e,i+r/2+4,a-r/2-4),u=Cn(c,o+19,s-19);for(let e of t)if((e.cell.q!==n.q||e.cell.r!==n.r)&&Math.abs(e.y-u)<e.radio+19&&Math.abs(e.x-l)<e.radio+r/2+4)return;return{x:l,y:u}},{x:f,y:p}=c,m=d(f,p+u)??d(f+l,p)??d(f-l,p)??d(f,p-u-22);if(m)return m;for(let e=36;e<s-o+36;e+=36)for(let t of[f,f+l,f-l,i,a]){let n=d(t,p+e)??d(t,p-e);if(n)return n}}var xl=Math.PI*2,Sl=[8880002,7370885,5658210,10193792,11969171,6515827],Cl=[8546404,12160884,11630936,9141873,7365733],wl=(e,t,n)=>e+(t-e)*n,Tl=(e,t,n)=>[wl(e[0],t[0],n),wl(e[1],t[1],n),wl(e[2],t[2],n)];function El(e,t){if(!e.cells.size)return null;let n=[],r=[],i=new G;function a(e,t){n.push(...e),r.push(i.r*t,i.g*t,i.b*t)}function o(e,t,n,r=1,i=r,o=r){a(e,r),a(t,i),a(n,o)}let s=Bt(e),c=[...e.cells.values()].flatMap(t=>{if(t.def.kind===`lago`)return[];let{cell:n,def:r}=t,i=[0,1,2,3,4,5].map(t=>e.get(j(n,t))),a=[Sn(t),...i.flatMap(e=>e&&e.def.kind!==`lago`?[Sn(e)]:[])];return i.flatMap((i,o)=>i?.def.kind===`lago`?[{cell:n,k:o,campos:a,monte:r.kind===`monte`,arroyo:xn(i,t,(o+3)%6,e),caleta:Ln(i)===(o+3)%6}]:[])});if(!c.length)return null;let l=Math.floor(15e3/c.length),u=Math.min(12,Math.max(2,Math.floor(l/12))),d=t===`lacar`;for(let{cell:e,k:t,monte:r,campos:a,arroyo:f,caleta:p}of c){let c=f?8:u,m=n.length+l*9,h=e=>n.length+e*9<=m,[g,_]=Te(e.q,e.r,2),v=t*xl/6,y=Math.cos(v),b=-Math.sin(v),x=Math.imul(e.q,73856093)^Math.imul(e.r,19349663)^Math.imul(t+7,83492791),S=ee(x),C=s.get(H(e))===t,w=dn((g+y*or)*.41,(_+b*or)*.41,906),T=!p&&(r||w<(d?.245:.477)),E=T?Sl:Cl,D=e=>{let t=g+y*or-b*e,n=_+b*or+y*e,r=dn(t*2.4,n*2.4,720),i=dn(t*.82,n*.82,421),o=.042+.134*r+(1-e*e)*(.174*i+(p?.085:T?0:.047)),s=f?.25*Math.sign(e):0,c=(t,n)=>{let r=o*t,i=e-(e-s)*r/(or*(1-Math.abs(s))),c=g+y*(or-r)-b*i,l=_+b*(or-r)+y*i;return[c,Pn(a,c,l).h+n,l]};return[c(0,.002),c(.21,.014),c(.76,.016),c(1,-.009)]},O=ee(x^3173),k=Array.from({length:c+1},(e,t)=>D(-1+2*t/c)),A=T?[9734525,1289e4,9272946]:d?[11962966,15713924,11436120]:[11438173,14465157,10518377];for(let e=0;e<c;e++){if(f&&Math.abs((2*e+1)/c-1)<.25)continue;let t=k[e],n=k[e+1];for(let e=0;e<3;e++){i.setHex(A[e]);let r=.88+O()*.21,a=r*(e===2?.62:.91);o(t[e],t[e+1],n[e],r,a,r),o(n[e],t[e+1],n[e+1],r,a,a)}}let j=(e,t)=>{let n=Math.max(0,Math.min(1,(e+1)*.5))*c,r=Math.min(c-1,Math.floor(n));return Tl(k[r][t],k[r+1][t],n-r)};function M(e,t,n){let[r,a,s]=e,c=n?6:4,l=S()*xl,u=t*(.72+S()*.47),d=[],f=[],p=[r+.23*t*(S()-.5),a+u,s+.31*t*(S()-.5)];i.setHex(S.pick(E));for(let e=0;e<c;e++){let n=l+e*xl/c,i=t*(.8+.27*S()),o=i*Math.cos(n),p=i*Math.sin(n);d.push([r+o,a-.62*t,s+p]),f.push([r+.72*o+.12*p,a+u*(.47+S()*.25),s+.7*p-.13*o])}for(let e=0;e<c;e++){let t=(e+1)%c;n&&(o(d[e],f[e],d[t],.34,.94,.34),o(d[t],f[e],f[t],.34,.94,.94));let r=n?f:d;o(r[e],p,r[t],n?.94:.55,1.29,n?.94:.55)}}let N=(S()-.5)*.71,te=S.chance(.5)?-1:1;for(let e=0;e<(T?4:2);e++){let t=N+te*[0,.31,-.27,.5][e];if(C&&Math.abs(t)<.57||f&&Math.abs(t)<.52)continue;let n=j(t,2),r=or-(n[0]-g)*y-(n[2]-_)*b,i=Math.min(r*.83,(T?.151:.081)*[1,.72,.56,.45][e]*(.83+.33*S())),a=i>.091&&h(25);h(4)&&M(n,i,a)}let P=T?1:S.int(2,4);for(let e=0;e<P&&h(5);e++){let t=-te*(.42+e*.119+.09*S());if(C&&Math.abs(t)<.63||f&&Math.abs(t)<.405)continue;let[n,r,a]=j(t,2),s=.1+S()*.16;i.setHex(S.pick(d?[10395705,14067516,8360509]:[8497470,6197560,10795839]));for(let e=0;e<5;e++){let t=xl*e/5,i=Math.cos(t),c=Math.sin(t);o([n+c*.029,r-.055,a-i*.029],[n-c*.029,r-.055,a+i*.029],[n+i*.064,r+s*(.5+S()*.58),a+c*.064],.46,.46,1.46)}if(!T&&e===0&&h(9)){i.setHex(6848816),o([n-.013,r-.03,a],[n+.013,r-.03,a],[n,r+s,a]),i.setHex(S.pick([10773213,13993705,15560844]));for(let e=0;e<4;e++){let t=e*xl/4,i=.045*Math.cos(t),c=.045*Math.sin(t),l=[n+i,r+s,a+c],u=[n-c,r+s,a+i];o(l,[n,r+s+.128,a],u,1,1.8,1),o(l,u,[n,r+s-.081,a],1,1,.65)}}}for(let e=0;e<14&&h(4);e++){let e=S()*1.73-.865;f&&Math.abs(e)<.341||M(Tl(j(e,1),j(e,2),.23+.73*S()),.011+S()**2*.024,!1)}}let f=new qt;return f.setAttribute(`position`,new an(n,3)),f.setAttribute(`color`,new an(r,3)),f.computeVertexNormals(),f}var Dl=new G(16760403),Ol={tarde:[16769978,3.25,16774384,16763040,1.95],dia:[16774105,3.1,14742527,16767683,1.88],noche:[9815807,1.5,10395619,9862850,1.06]};function kl(e){let t=e.getContext(`webgl2`,{alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:`low-power`});if(!t)return new Ec(e);let n=new Co({canvas:e,context:t,alpha:!0,antialias:!0});return n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.setClearColor(0,0),n}var Al=new we({color:16772246,side:2});function jl(e,t=.022){let n=[];if(e instanceof bt){let t=e.children[0].geometry.getAttribute(`position`);for(let e=0;e<t.count;e++){let r=Math.abs(t.getX(e)),i=Math.abs(t.getZ(e));Math.max(r,r*.5+i*Math.sqrt(3)/2)>=or-.001&&n.push(new U(t.getX(e),t.getY(e)+.025,t.getZ(e)))}n.sort((e,t)=>Math.atan2(e.z,e.x)-Math.atan2(t.z,t.x))}else for(let e=0;e<6;e++){let[t,r]=gn(e);n.push(new U(t,-.038,r))}let r=[],i=[];for(let[e,a]of n.entries()){r.push(a.x*1.006,a.y,a.z*1.006,a.x*(1-t),a.y,a.z*(1-t));let o=e*2,s=(e+1)%n.length*2;i.push(o,s,o+1,s,s+1,o+1)}let a=new qt;a.setAttribute(`position`,new an(r,3)),a.setIndex(i);let o=new T(a,Al);return o.raycast=()=>{},e.add(o),o}var Ml=class{compacta=!1;invierno=!1;cubierto=!1;camera=new An;scene=new Ie;root=new bt;land=new Dn;obras=new Wn;selected=[];working=!1;paisaje=new bt;material=new N({vertexColors:!0,side:2});zona;sun=new sn;ambient=new _t;draw;agua;papel;fx;brisa=new Ks;oleaje=new Vs;nightWindows=new WeakMap;ray=new a(new U,new U(0,-1,0));movimientoReducido=matchMedia(`(prefers-reduced-motion: reduce)`);still=this.movimientoReducido.matches;lastFx=-1/0;lastBusy=!1;w=1;h=1;light=`tarde`;open=[];valores=new Map;propuesta;puntas=[];cierres=new Set;opciones(e,t,r,i=new Set){if(this.cierres=i,this.puntas=[],r&&this.mapa){for(let e of this.mapa.cells.values())if(n(wt(e.def),vt(e))===r)for(let n of se(e))t.has(H(j(e.cell,n)))&&!this.mapa.get(j(e.cell,n))&&this.puntas.push({cell:e.cell,lado:n,agua:r===`agua`})}this.open=e,this.valores=t,this.mejor=_l([...t.values()].filter(e=>e>0)),this.camera.dirty=!0,this.visibles=this.guias(),this.lastFx=-1/0}visibles=[];get marcas(){return this.visibles}mejor=1/0;seleccionRegion=[];relojRegion=0;festejo;destacar(e,t=2950){clearTimeout(this.relojRegion),this.seleccionRegion=e,this.lastFx=-1/0,t&&e.length&&(this.relojRegion=window.setTimeout(()=>this.destacar([]),t))}celebrar(e){if(!e.length)return;let t=e.map(e=>{let t=En(e,this.mapa?.get(e)?.def.kind===`lago`?-.16:.08);return{centro:t,borde:Array.from({length:6},(e,n)=>{let[r,i]=gn(n,1.97);return new U(r,0,i).add(t)})}}),[n,r,i]=e,a=t[0].centro.clone();i&&S(n,r)===1&&S(r,i)===1&&S(n,i)===1&&a.add(t[1].centro).add(t[2].centro).multiplyScalar(1/3),a.y=.21,this.festejo={inicio:performance.now(),fichas:t,vertice:a},this.lastFx=-1/0}iluminarObjetivo(e){if(!this.festejo)return;let{inicio:t,fichas:n,vertice:r}=this.festejo,i=this.still?1.26:e-t/1e3,a=Cn((2.4-i)/.54,0,1),o=this.fx,s=this.camera,c=Cn(s.focal/s.distance,14,44);o.save(),o.lineJoin=`round`;for(let[e,t]of n.entries()){let l=i-.44*e/Math.max(1,n.length-1);if(l<0)continue;let u=t.borde.map(e=>s.project(e));if(u.some(e=>!e.visible))continue;let d=a*Cn(l/.16,0,1),f=Math.max(0,1-Math.abs(l-.2)/.42);o.beginPath();for(let e of u)o.lineTo(e.x,e.y);o.closePath(),o.globalAlpha=d*(.1+.26*f),o.fillStyle=`#ffe384`,o.fill(),o.globalAlpha=d*.8,o.lineWidth=4.8+f*2,o.strokeStyle=`#9a581e`,o.stroke(),o.globalAlpha=d,o.lineWidth=2.6+f*2,o.strokeStyle=f>.35?`#fffbd0`:`#ffdd74`,o.stroke();let p=Cn(l/.6,0,1);if(p>0&&p<1){let e=t.centro.clone().lerp(r,p);e.y+=Math.sin(p*Math.PI)*.9;let n=s.project(e);this.estrella(n.x,n.y,c*.36*Math.sin(p*Math.PI))}}let l=s.project(r);if(l.visible&&i>.65){let e=Cn((i-.65)/.33,0,1),t=c*(.46+Math.sin(e*Math.PI)*.28);o.globalAlpha=a*e;let n=o.createRadialGradient(l.x,l.y,0,l.x,l.y,t*2.5);n.addColorStop(0,`#fff9ac`),n.addColorStop(.38,`#ffbe42bd`),n.addColorStop(1,`#ffb43500`),o.fillStyle=n,o.fillRect(l.x-t*2.5,l.y-t*2.5,5*t,5*t),this.estrella(l.x,l.y,t),this.estrella(l.x-1.1*t,l.y-t*.6,t*.32),this.estrella(l.x+.95*t,l.y+t*.54,t*.22)}o.restore()}estrella(e,t,n){let r=this.fx,i=n*.12;r.beginPath(),r.moveTo(e,t-n),r.quadraticCurveTo(e+i,t-i,e+n*.78,t),r.quadraticCurveTo(e+i,t+i,e,t+n),r.quadraticCurveTo(e-i,t+i,e-n*.78,t),r.quadraticCurveTo(e-i,t-i,e,t-n),r.lineWidth=1.4,r.strokeStyle=`#a35913`,r.stroke(),r.fillStyle=`#fffde3`,r.fill()}marcarRegion(e,t){if(!e.length)return;let n=new Set(e.map(H)),r=this.fx;r.save(),r.lineJoin=r.lineCap=`round`,r.beginPath();for(let t of e){let e=this.mapa?.get(t)?.def.kind===`lago`,i=En(t,e?-.21:.07);for(let e=0;e<6;e++)if(!n.has(H(j(t,e))))for(let t of[e-1,e]){let[n,a]=gn(t),o=this.camera.project(new U(n,0,a).add(i));t===e?r.lineTo(o.x,o.y):r.moveTo(o.x,o.y)}}r.globalAlpha=.58,r.strokeStyle=`#4a361b`,r.lineWidth=4,r.stroke(),r.globalAlpha=.86+.13*Math.cos(t*4),r.lineWidth=2.1,r.strokeStyle=`#ffea88`,r.stroke(),r.restore()}marcarRumbo(e,t,r,i){if(i?.trazado){let a=this.fx,o=ie(i.patron,t);a.save();for(let t=0;t<6;t++){let s=!!(i.bloqueos&1<<t),c=!!(i.enlaces&1<<t);if(!s&&!c&&!o.includes(t))continue;let l=t*Math.PI/3,u=this.camera.project(new U(Math.cos(l)*1.71,0,-Math.sin(l)*1.71).add(En(e,r===`lago`?-.12:.16)));u.visible&&(a.beginPath(),a.arc(u.x,u.y,s||c?8.5:5,0,2*Math.PI),a.fillStyle=c?`#087555`:s?`#ad3a1d`:n(r,i.patron)===`agua`?`#129cc0`:`#da862a`,a.fill(),a.lineWidth=1.6,a.strokeStyle=`#fff7d2`,a.stroke(),(c||s)&&(a.beginPath(),a.lineWidth=2,a.lineCap=`round`,a.lineJoin=`round`,c?(a.moveTo(u.x-3.6,u.y),a.lineTo(u.x-1,u.y+2.5),a.lineTo(u.x+3.8,u.y-3)):(a.moveTo(u.x-2.5,u.y-2.5),a.lineTo(u.x+2.5,u.y+2.5),a.moveTo(u.x+2.5,u.y-2.5),a.lineTo(u.x-2.5,u.y+2.5)),a.stroke()))}a.restore();return}if(t<0)return;let a=this.fx,o=r===`bosque`?[t,(t+2)%6]:[t];a.save();let s=En(e,r===`lago`?-.18:.14);for(let e of o){let t=e*Math.PI/3,n=this.camera.project(new U(Math.cos(t)*1.7,0,-Math.sin(t)*1.7).add(s));n.visible&&(a.beginPath(),a.arc(n.x,n.y,4.2,0,2*Math.PI),a.fillStyle=r===`bosque`||r===`lago`?`#46d4ea`:`#ffce65`,a.lineWidth=4,a.strokeStyle=`#23594e`,a.stroke(),a.lineWidth=1.6,a.strokeStyle=`#fff9d5`,a.stroke(),a.fill())}a.restore()}agrupadas=0;get fueraDeVista(){return this.open.length-this.visibles.length-this.agrupadas}celdas=[];navegacion=new dc;mallas=new Map;ribera;borde=``;arranque=!1;pulso;asiento=new gl;bandurrias=new Zs;foco;entorno=new bt;ocultas=new Set;mapa;casas=[];nombre(e,t=!1){let n=this.mapa?.get(e);if(!n||!this.mapa)return``;let r=this.land.at(e)?.children[0],i=r instanceof T?r.geometry.userData.cordillera?.familia:void 0,a=wt(n.def),o=ns(n,this.mapa,this.casas,i);return!t||o===V[a]||a===`pueblo`?o:a===`monte`?o+` · `+ns(n,this.mapa,this.casas):V[a]+` · `+o}ubicaciones=new Set;chosen;aro;constructor(e,t,n){this.draw=kl(e),this.fx=n.getContext(`2d`),this.papel=t.getContext(`2d`),this.agua=new $c(t),this.root.add(this.land.group,this.paisaje,this.obras.group),this.scene.add(this.root,this.sun,this.sun.target,this.ambient,this.navegacion.grupo);let r=this.sun;r.layers.enable(1),this.ambient.layers.enable(1),r.castShadow=!0,r.shadow.mapSize.setScalar(1536),r.shadow.normalBias=.019,r.shadow.bias=-26e-5,r.shadow.intensity=.84,this.setLight(`tarde`),this.camera.surface=(e,t)=>{this.ray.ray.origin.set(e,12,t);let n=this.land.group.children.filter(n=>Math.abs(n.position.x-e)<2&&Math.abs(n.position.z-t)<2);return this.ray.intersectObjects(n.map(e=>e.children[0]),!1)[0]?.point.y??-.38},e.addEventListener(`webglcontextrestored`,()=>{this.camera.dirty=this.draw.shadowMap.needsUpdate=!0})}windows(e=this.root){e.traverse(e=>{if(!(e instanceof T))return;let t=e.geometry.getAttribute(`color`);if(!t)return;let n=this.nightWindows.get(e);if(!n){n=[];for(let e=0;e<t.count;e++)Math.abs(t.getX(e)-Dl.r)+Math.abs(t.getY(e)-Dl.g)+Math.abs(t.getZ(e)-Dl.b)<1e-4&&n.push(e,t.getX(e),t.getY(e),t.getZ(e));this.nightWindows.set(e,n)}for(let e=0;e<n.length;e+=4)this.light===`noche`?t.setXYZ(n[e],15,4.7,.34):t.setXYZ(n[e],n[e+1],n[e+2],n[e+3]);n.length&&(t.needsUpdate=!0)})}ajustarSol(){let{x:e,z:t,radio:n}=this.camera.limites,r=Math.max(14,n+5),i=this.light,a=this.sun;a.target.position.set(e,0,t),a.position.set(-19,i===`dia`?36:20,i===`noche`?-12:11);let o=Math.max(a.position.length(),r+2);a.position.setLength(o).add(a.target.position);let s=a.shadow.camera;Object.assign(s,{left:-r,right:r,top:r,bottom:-r,near:.15,far:Math.max(100,o+r)}),s.updateProjectionMatrix()}setLight(e){this.light=e;let[t,n,r,i,a]=Ol[e];this.ambient.color.set(r),this.ambient.groundColor.set(i),this.ambient.intensity=a,this.sun.color.set(t),this.sun.intensity=n,this.ajustarSol(),this.cubierto&&gc(this.root,!1),this.windows(),this.cubierto&&gc(this.root,!0),this.draw.shadowMap.needsUpdate=this.camera.dirty=!0}litoral(e,t){let n=t+`|`+[...e.cells].map(([t,n])=>[t,wt(n.def),n.rot,vt(n),o(n),pn(n,e).join(``),M(n.def)].join(`:`)).sort().join(`;`);if(this.borde!==n){this.borde=n,this.ribera&&=(this.ribera.removeFromParent(),this.ribera.geometry.dispose(),void 0);let r=El(e,t);r&&(this.ribera=new T(r,this.material),this.ribera.receiveShadow=!0,this.ribera.raycast=()=>{},this.paisaje.add(this.ribera))}let r=Bt(e),i=Jn(e),a=new Map;for(let[n,s]of e.cells){let c=wt(s.def),l=i.get(n),u=M(s.def);if(!l&&c!==`lago`&&c!==`linde`&&(c!==`soto`||u===0))continue;let d=r.get(n)??-1,f=c===`lago`?wn(e,s.cell):``,p=[n,c,s.def.id,s.rot,u,vt(s),o(s),d,t,f,l?JSON.stringify(l):``].join(`/`),m=this.mallas.get(p);if(!m){let n=qn(e,s.cell,c,t,u,d,l);m=new T(n,this.material),c===`lago`&&this.oleaje.incluir(m),m.position.copy(En(s.cell)),m.userData.cell=s.cell,m.userData.agua=c===`lago`||c===`termas`,m.receiveShadow=m.castShadow=!0,this.paisaje.add(m)}a.set(p,m)}for(let[e,t]of this.mallas)a.has(e)||(t.removeFromParent(),t.geometry.dispose());this.mallas=a,this.navegacion.sync(e,r,a.values())}sync(e,t,n=[],r,i){this.festejo=void 0,this.destacar([]);let a=this.foco?.obj&&r&&H(this.foco.cell)===H(r)?this.foco.obj.position.y:void 0;this.quitarFoco(),this.asiento.terminar(),this.aro?.removeFromParent(),this.aro?.geometry.dispose(),this.aro=void 0,this.cubierto&&gc(this.root,!1),this.zona=this.agua.zona=t,this.celdas=[...e.cells.values()].map(e=>e.cell),this.ubicaciones=new Set(e.cells.keys()),this.camera.setCells(this.celdas,this.celdas.filter(t=>e.villages.has(H(t)))),this.arranque=!this.celdas.length,this.arranque&&(this.pulso=void 0),this.litoral(e,t),this.bandurrias.sync(e);let o=hn(e),s=o.find(e=>e.cell.q===r?.q&&e.cell.r===r?.r&&i===e.sector);this.selected=s?[s,...o.filter(e=>e!==s&&e.esquina===s.esquina)]:[],this.propuesta=void 0,this.puntas=[],this.mapa=e,this.casas=o,this.land.art=Vn(e,t,o);let c=Un(e);this.land.sync(c),this.obras.sync(o,r,a!==void 0),this.root.updateMatrixWorld(!0),this.open=n,this.visibles=[],this.agrupadas=0,r&&!s&&this.vistaLejana&&(!this.chosen||H(this.chosen)!==H(r))&&this.camera.encuadrarObjetivo(r),this.chosen=s?void 0:r;let l=[...this.obras.chimneys];for(let e of this.mallas.values())for(let t of e.geometry.userData.chimneys??[])l.push(new U().fromArray(t).add(e.position));for(let{cell:e}of c.cells.values()){let t=this.land.at(e);t.userData.cell=e,Hn(t);for(let e of t.userData.chimneys??[])l.push(new U().fromArray(e))}if(this.light===`noche`&&this.windows(),this.invierno&&gc(this.root,!0),this.brisa.sync(l,this.land.group),this.cubierto=this.invierno,r&&!s){let e=this.land.at(r)??this.detalleEn(r);e&&(this.aro=jl(e,this.compacta?.067:.022)),this.still||this.asentar(r,!1,a)}this.ajustarSol(),this.draw.shadowMap.needsUpdate=this.camera.dirty=!0}resize(e,t){this.w=e,this.h=t,this.camera.resize(e,t),this.camera.update(),this.visibles=this.guias(),this.agua.resize(e,t);let n=Math.min(2,devicePixelRatio,Math.sqrt(18e5/(e*t)));this.fx.canvas.width=Math.round(e*n),this.fx.canvas.height=Math.round(t*n),this.fx.setTransform(n,0,0,n,0,0),this.draw instanceof Ec||(this.draw.setPixelRatio(Math.min(2.25,devicePixelRatio,Math.sqrt(25e5/(e*t)))),this.draw.setSize(e,t,!1))}postal(e,t,n=!1,r=0){this.quitarFoco(),this.asiento.terminar();let i=performance.now();return this.obras.tick(i),this.obras.tick(i+1e3),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0,fl(this.scene,this.zona,this.light,e,t,this.celdas,this.invierno,n?this.mapa:void 0,r)}zoomCasa(){let e=this.selected[0];if(!e)return;let t=this.selected.reduce((e,t)=>e+t.x,0)/this.selected.length,n=this.selected.reduce((e,t)=>e+t.z,0)/this.selected.length,r=this.camera,i=e.ala?e.ala.angle+Math.PI/2:e.casa.angle,o=r.distanciaDetalle(e.pisos,this.selected.length),s=new a,c=1/0,l=r.yaw,u=29;for(let a of[28,43,57])for(let d of[-.27,.27,Math.PI-.27,Math.PI+.27,-.84,.84,Math.PI-.84,Math.PI+.84]){let f=i+d,p=a*Math.PI/180,m=new U(Math.cos(p)*Math.sin(f),Math.sin(p),Math.cos(p)*Math.cos(f)),h=new U(t,.28+e.pisos*.21,n).addScaledVector(m,o),g=.027*(a-28)+.22*Math.abs(Math.atan2(Math.sin(f-r.yaw),Math.cos(f-r.yaw)))+.24*Math.abs(Math.sin(d))+(e.ala?0:.86*(1-Math.cos(d)));if(!(g>=c)){for(let e of this.selected){let t=new U(e.x,.23+.31*e.pisos,e.z);s.set(h,t.clone().sub(h).normalize()),s.far=h.distanceTo(t);let n=s.intersectObject(this.root,!0)[0];n&&n.object.userData.casa?.esquina!==e.esquina&&(g+=2)}g<c&&(c=g,l=f,u=a)}}r.detail(t,n,e.pisos,l,u,o)}detalleEn(e){for(let t of this.mallas.values())if(H(t.userData.cell)===H(e))return t}asentar(e,t,n){let r=H(e),i=this.obras.group.children.filter(e=>H(e.userData.cell)===r),a=this.land.at(e),o=this.detalleEn(e);a&&i.push(a),o&&i.push(o),this.asiento.iniciar(i,performance.now(),t?`confirmar`:n===void 0?`colocar`:`apoyar`,n)}onda(e,t){this.still||(this.asentar(e,!0),this.pulso={p:En(e,t===`lago`?-.22:.04),t:performance.now()+65,tipo:t})}quitarFoco(){if(this.foco){if(this.foco.obj){for(let e of this.ocultas)e.visible=!0;this.ocultas.clear(),On(this.entorno),On(this.foco.obj),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0}this.foco=void 0,this.lastFx=-1/0}}ocultar(e){e&&e.visible&&(this.ocultas.add(e),e.visible=!1)}mirar(e,t,n,r,i,a){let s=n?.get(e),c=s&&[s.rot,M(s.def),vt(s),o(s)].join(`/`),l=n?void 0:i?d(i):this.nombre(e,!0);if(this.foco&&H(this.foco.cell)===H(e)&&t===this.foco.tipo&&l===this.foco.nombre&&c===this.foco.modelo&&!!n==!!this.foco.obj)return;this.quitarFoco();let u;if(n){let r=ut(e).filter(e=>{let r=wt(n.get(e)?.def);return r&&as(t,r)});if(this.mapa&&(t===`lago`||t===`bosque`||t===`monte`))for(let[e,t]of this.mapa.cells){if(t.def.kind!==`bosque`||r.some(t=>H(t)===e))continue;let i=n.cells.get(e);vn(t,this.mapa)!==vn(i,n)&&r.push(t.cell)}let i=new Set(r.map(H).filter(e=>n.villages.has(e))),a=jt(t)||[...i].some(e=>!vt(n.cells.get(e))),o=a?hn(n):this.casas,s=new Map;if(a&&i.size)for(let e of this.obras.group.children){let t=e.userData.casa;e instanceof T&&t&&i.has(H(t.cell))&&s.set(H(t.cell)+`/`+t.sector,e)}let c=e=>{if(!a)return!1;let t=H(e.cell)+`/`+e.sector;return s.get(t)?.userData.casa.clave!==e.clave||(s.delete(t),!1)};if(u=tr(n,e,this.zona,t===`lago`?this.oleaje.material:this.material,o),this.scene.add(u),t===`lago`||r.some(e=>n.get(e)?.def.kind===`lago`)){this.ocultar(this.ribera);let e=El(n,this.zona);e&&this.entorno.add(new T(e,this.material))}u.updateMatrixWorld(!0),this.light===`noche`&&this.windows(u),this.invierno&&gc(u,!0);for(let e of r){let t=n.get(e)?.def.kind===`lago`?this.oleaje.material:this.material,r=tr(n,e,this.zona,t,o,c);this.entorno.add(r),this.ocultar(this.land.at(e)),this.ocultar(this.detalleEn(e))}for(let e of s.values())this.ocultar(e);this.entorno.children.length&&(this.scene.add(this.entorno),this.entorno.updateMatrixWorld(!0),this.light===`noche`&&this.windows(this.entorno),this.invierno&&gc(this.entorno,!0));let l=u.children[0];(l instanceof bt||l instanceof T)&&jl(l),hl(u,this.still?250:0,this.ocultas.size>0),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0}else if(!this.still){let t=this.land.at(e);t&&this.asiento.brisa(t,performance.now())}let f=n&&r&&!r.impedida?xt(n,e,r):void 0;this.foco={obj:u,cell:e,tipo:t,premio:r,pista:a,nombre:l,modelo:c,inicio:performance.now(),grupo:f},this.lastFx=-1/0}get vistaLejana(){return this.camera.extenso&&this.camera.focal/this.camera.distance<7}guias(){let e=this.open;if(this.agrupadas=0,this.vistaLejana){let t=new Map,{left:n,right:r,top:i,bottom:a}=this.camera.area;for(let o of e){let{x:e,y:s,visible:c}=this.camera.project(En(o,bn));if(!c||e<n-18||e>r+18||s<i-18||s>a+18)continue;let l=Math.floor(e/34)+`,`+Math.floor(s/34),u=t.get(l);u&&this.agrupadas++,(!u||(this.valores.get(H(o))??10)>(this.valores.get(H(u))??10))&&t.set(l,o)}e=[...t.values()]}return vl(this.camera,e,this.valores,this.arranque,this.chosen)}pick(e){let t=yl(this.visibles,e);if(t)return{cell:t.cell,marcada:!0};let n=this.camera.cast(e).intersectObject(this.root,!0).find(e=>e.object.visible||e.object instanceof T&&this.ocultas.has(e.object));if(n){let e=n.object.userData.cell??n.object.parent?.userData.cell;if(e)return{cell:e,casa:n.object.userData.casa}}let r=this.camera.plane(e,bn);if(!r)return;let i=Ve(r.x,r.z);if(!this.ubicaciones.has(H(i)))return{cell:i,marcada:this.visibles.some(e=>H(e.cell)===H(i)&&Math.hypot(e.ancla.x-e.x,e.ancla.y-e.y)<=e.radio)}}frame(e){this.still!==this.movimientoReducido.matches&&(this.still=this.movimientoReducido.matches,this.lastFx=-1/0);let t=this.camera;(t.busy||t.dirty||this.lastBusy)&&t.update(e);let n=this.foco,r=!!n?.obj&&!this.still&&hl(n.obj,e-n.inicio,this.ocultas.size>0),i=this.asiento.tick(e),a=this.obras.tick(e)||i||r,o=t.busy||a,s=this.draw instanceof Ec,c=t.dirty;(c||a||this.working)&&this.brisa.invalidar();let l=this.navegacion.tick(e,this.still||s)||c||a||this.working||o!==this.lastBusy;if(!a&&!this.working||s&&a||(this.draw.shadowMap.needsUpdate=!0),this.working=a,l){t.dirty&&(this.visibles=this.guias());let r=this.draw;if(s&&(o!==this.lastBusy||t.dirty)){let e=o?t.busy?35e4:82e4:19e5;r.setPixelRatio(Math.min(o?1:2,Math.sqrt(e/(this.w*this.h)))),r.setSize(this.w,this.h)}this.lastBusy=o,this.oleaje.cuadro(e,this.still),r.render(this.scene,t.cam),c&&(this.agua.compose(t,this.light,n?.obj?[...this.celdas,n.cell]:this.celdas,this.invierno),this.grilla()),t.dirty=!1}else this.draw instanceof Co&&!o&&!this.still&&!n?.obj&&t.focal/t.distance>10&&this.oleaje.animar(e,this.draw,this.scene,t.cam);this.agua.draw(e,o),this.festejo&&e-this.festejo.inicio>=2400&&(this.festejo=void 0,this.lastFx=-1/0),(l||this.lastFx===-1/0||!this.still&&e-this.lastFx>48)&&(this.overlay(this.still?0:e*.001),this.lastFx=e)}overlay(e){let t=this.fx,n=this.camera;t.clearRect(0,0,this.w,this.h),this.invierno&&yc(t,e,this.w,this.h);let r=this.light===`noche`,i=this.still||this.lastBusy||!!this.foco?.obj||!!this.festejo;if(this.brisa.draw(t,n,e,r,this.invierno,this.zona===`lacar`,i),this.bandurrias.draw(t,n,e,!r&&!i),this.pulso){let r=(e*1e3-this.pulso.t)/740;if(r>=1)this.pulso=void 0;else if(r>0){let{p:e}=this.pulso,i=n.project(e),a=(1.9+r*1.32)*n.focal/n.distance;i.visible&&(t.globalAlpha=(1-r)*.64,t.beginPath(),t.ellipse(i.x,i.y,a,a*Math.sin(n.tilt),0,0,2*Math.PI),t.strokeStyle=this.pulso.tipo===`lago`?`#dafef4`:`#fff1b9`,t.lineWidth=1.7,t.stroke(),t.globalAlpha=1,this.destellos(e,r,this.pulso.tipo))}}if(this.selected.length)for(let[r,i]of this.selected.entries()){let a=this.obras.cima(i)+.035,o=n.project(new U(i.x,a,i.z));if(!o.visible)continue;let s=r===0?6:3,c=o.y-6+Math.sin(e*3)*1.4;t.beginPath(),r===0?(t.moveTo(o.x-s,c-s*.9),t.lineTo(o.x,c+s*.28),t.lineTo(o.x+s,c-s*.9),t.closePath()):t.arc(o.x,c,s,0,2*Math.PI),t.strokeStyle=`#462412`,t.lineWidth=2,t.lineJoin=`round`,t.stroke(),t.fillStyle=r===0?`#fff6b8`:`#ffcd67`,t.fill()}let a=this.foco;if(this.seleccionRegion.length?this.marcarRegion(this.seleccionRegion,e):a?.grupo?.length&&this.marcarRegion(a.grupo,e),this.festejo&&this.iluminarObjetivo(e),this.open.length&&this.puntas.length&&!this.vistaLejana&&!this.chosen&&!a?.premio){t.save();for(let{cell:e,lado:n,agua:r}of this.puntas){let i=n*Math.PI/3,a=this.camera.project(new U(Math.cos(i)*1.83,0,-Math.sin(i)*1.83).add(En(e,.04)));a.visible&&(t.beginPath(),t.arc(a.x,a.y,4.3,0,Math.PI*2),t.fillStyle=r?`#118ab0`:`#c36a22`,t.fill(),t.strokeStyle=`#fff5cd`,t.lineWidth=1.7,t.stroke())}t.restore()}if(this.chosen&&this.mapa){let e=this.mapa.get(this.chosen);e&&(this.propuesta||!vt(e))&&this.marcarRumbo(e.cell,o(e),wt(e.def),this.propuesta)}else a?.premio&&this.marcarRumbo(a.cell,a.premio.giro,a.tipo,a.premio);this.visibles.length&&this.pintarGuias(e),this.foco&&this.etiqueta()}destellos(e,t,n){let r=this.fx,i=this.camera,a=n===`lago`||n===`termas`,o=n===`bosque`||n===`monte`,s=a?[`#b2ffff`,`#fffde8`]:o?[`#adc558`,`#f3b644`]:[`#ffdd98`,`#fffbea`],c=Cn(.045*i.focal/i.distance,1.3,3);r.save();for(let n=0;n<15;n++){let a=2.4*n+e.x,l=Cn((t-n%4*.032)*1.2,0,1),u=1.58+l*(.42+.2*Math.cos(n*7)),d=4*l*(1-l)*(.28+n%5*.095),f=i.project(new U(e.x+Math.sin(a)*u,e.y+d,e.z+Math.cos(a)*u));f.visible&&(r.globalAlpha=.88*Math.sin(Math.PI*l),r.fillStyle=s[n%2],r.beginPath(),r.ellipse(f.x,f.y,c*(o?1.45:1),c*(o?.6:1),a+l*4,0,2*Math.PI),r.fill())}r.restore()}etiqueta(){let{cell:e,tipo:t,premio:n,pista:r}=this.foco,i=this.fx,a=this.camera;if(!a.project(En(e,-.38)).visible)return;let o=n?.extra,s=n?.impedida?r||`No encaja`:n?`+`+n.puntos+` pts`+(r?`  ·  `+r:``)+(o?`  ·  +`+o+(o===1?` turno`:` turnos`):r?``:n.cortes?`  ·  `+n.cortes+(n.cortes===1?` corte`:` cortes`):n.encajes?`  ·  `+n.encajes+(n.encajes===1?` enlace`:` enlaces`):``):this.foco.nombre||V[t];i.save(),i.font=`bold 14px DM, sans-serif`;let c=Math.ceil(i.measureText(s).width)+24,l=bl(a,this.visibles,e,c);if(!l)return i.restore();let{x:u,y:d}=l;i.beginPath(),i.roundRect(u-c/2,d-15,c,30,15),i.shadowColor=`#36251850`,i.shadowBlur=8,i.shadowOffsetY=2,i.fillStyle=n?.impedida?`#8e432d`:o?`#aa4825`:n?`#15493e`:`#fffae5`,i.fill(),i.shadowColor=`transparent`,i.lineWidth=1.25,i.strokeStyle=n?`#fff1bc`:`#bf935b`,i.stroke(),i.fillStyle=n?`#fffbe8`:`#21493c`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(s,u,d+.45),i.restore()}grilla(){let e=this.papel,t=this.camera,n=this.light===`noche`,r=this.foco?.obj?H(this.foco.cell):``,i=this.arranque?1:Cn((t.tilt-.32)/.54,0,1);if(e.save(),i){e.globalAlpha=i;for(let{cell:i,central:a,puntos:o,elegida:s}of this.visibles){if(s||H(i)===r||this.compacta&&!a)continue;let c=o!==10,l=o>=30,u=En(i,bn);e.beginPath();let d=!0;for(let n=0;n<6;n++){let[r,i]=gn(n,1.9),a=t.project(new U(r,0,i).add(u));if(!a.visible){d=!1;break}e.lineTo(a.x,a.y)}d&&(e.closePath(),e.lineWidth=a?2:1,e.fillStyle=a?`#fffbdfbd`:l?`#ffcf676b`:c?`#fff9db6b`:`#fffde733`,e.fill(),a||e.setLineDash([4,4]),e.strokeStyle=a?`#b16931`:n?`#fff6ca7a`:l?`#a75e1d`:`#345b4575`,e.stroke(),e.setLineDash([]))}}e.restore()}pintarGuias(e){let t=this.fx,n=this.camera,r=this.foco?.obj?H(this.foco.cell):``;t.save(),t.lineCap=`round`;for(let e of this.visibles)H(e.cell)!==r&&(this.compacta&&e.elegida||Math.hypot(e.x-e.ancla.x,e.y-e.ancla.y)<=e.radio+1||(t.beginPath(),t.moveTo(e.ancla.x,e.ancla.y),t.lineTo(e.x,e.y),t.strokeStyle=`#203f37ab`,t.lineWidth=3,t.stroke(),t.strokeStyle=`#fff7dd`,t.lineWidth=1.5,t.stroke(),t.beginPath(),t.arc(e.ancla.x,e.ancla.y,2.3,0,Math.PI*2),t.fillStyle=`#fff7dd`,t.fill()));for(let i of this.visibles){if(H(i.cell)===r)continue;let{central:a,radio:o,puntos:s,elegida:c}=i;if(s<=0){c||this.marcaIncompatible(i);continue}if(!c&&!this.propuesta&&this.cierres.has(H(i.cell))&&(t.save(),t.globalAlpha=1,t.beginPath(),t.arc(i.x,i.y,this.compacta?13.5:o+3,0,2*Math.PI),t.lineWidth=4,t.strokeStyle=`#fff8df`,t.stroke(),t.lineWidth=2.5,t.strokeStyle=`#087ba3`,t.stroke(),t.restore()),this.compacta&&!a){c||this.marcaMovil(i);continue}let l=s!==10,u=s>=30,d=c&&Math.hypot(i.x-i.ancla.x,i.y-i.ancla.y)<=o?Cn((1.04-n.tilt)/.24,0,1):1;d&&(t.globalAlpha=d,a&&(t.beginPath(),t.arc(i.x,i.y,o+5+1.3*Math.sin(e*3),0,Math.PI*2),t.fillStyle=`#fffad737`,t.fill()),t.beginPath(),t.arc(i.x,i.y,o,0,Math.PI*2),t.fillStyle=c?`#ffdf94`:a?`#b7552f`:u?`#ba5126`:l?`#216353`:`#285749e3`,t.fill(),t.strokeStyle=c?`#275044`:a||u?`#fff4cf`:`#ffffe7dd`,t.lineWidth=1.5,t.stroke(),t.beginPath(),c?(t.moveTo(i.x-o*.43,i.y),t.lineTo(i.x-o*.1,i.y+o*.3),t.lineTo(i.x+o*.47,i.y-o*.34),t.strokeStyle=`#204f42`,t.lineWidth=2.5,t.stroke()):l?(t.font=`bold `+Math.max(this.compacta?12:0,Math.round(o*.9))+`px DM, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffffec`,t.fillText(String(s),i.x,i.y+.4,o*1.7)):(t.moveTo(i.x-o*.44,i.y),t.lineTo(i.x+o*.44,i.y),t.moveTo(i.x,i.y-o*.44),t.lineTo(i.x,i.y+o*.44),t.strokeStyle=`#fffceb`,t.lineWidth=a?2.6:1.8,t.stroke()))}t.restore()}marcaIncompatible(e){let t=this.fx;t.save(),t.translate(e.x,e.y);let n=e.puntos===0;t.lineCap=t.lineJoin=`round`,t.globalAlpha=this.propuesta?.47:n?.85:.55,t.strokeStyle=this.light===`noche`?`#ffe9bc`:n?`#96501c`:`#664938`,t.lineWidth=n?1.9:1.6,t.beginPath(),t.arc(0,0,n?5.8:2.8,n?.05:0,n?5.42:2*Math.PI),n&&(t.lineTo(4,-8),t.moveTo(4,-4.4),t.lineTo(0,-4)),t.stroke(),t.restore()}marcaMovil(e){let t=this.fx,n=e.puntos===this.mejor&&!this.propuesta,r=this.light===`noche`,i=this.visibles.length>12&&this.camera.tilt>.86&&Math.hypot(e.x-e.ancla.x,e.y-e.ancla.y)<=e.radio,a=n?5.5:this.propuesta||i?3:4.5;t.save(),n&&(t.beginPath(),t.arc(e.x,e.y,11,0,Math.PI*2),t.fillStyle=`#ffd27b`,t.fill(),t.strokeStyle=`#a96821`,t.lineWidth=1,t.stroke()),t.globalAlpha=n?1:this.propuesta?.46:i?.61:.84,t.beginPath(),t.moveTo(e.x-a,e.y),t.lineTo(e.x+a,e.y),t.moveTo(e.x,e.y-a),t.lineTo(e.x,e.y+a),n||(t.strokeStyle=r?`#15352f`:`#fff8df`,t.lineWidth=4,t.stroke()),t.strokeStyle=n?`#763c14`:r?`#fff2cc`:`#305c4d`,t.lineWidth=1.8,t.stroke(),t.restore()}},J=e=>document.getElementById(e),Y=e=>J(e),Nl=e=>`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,Pl={port:Nl(`<path d="m2 10 10-8 10 8M5 8v12h14V8M10 20v-7h4v7M3 20h18"/>`),home:Nl(`<path d="m2 16 6-10 4.6 7.3 3.6-5.8L22 16H2Zm3 3.6h14"/><circle cx="13.9" cy="5" r="1.6"/>`),map:W(`fit`),tarde:Nl(`<path d="M2 16h20M5 20h14M6.5 16a5.5 5.5 0 1 1 11 0M12 4v2M4.2 8l1.5 1.5M18.3 9.5 20 8"/>`),dia:Nl(`<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5 6 6m12 12 1.5 1.5m0-15L18 6M6 18l-1.5 1.5"/>`),noche:Nl(`<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14ZM17 3v5m-2.5-2.5h5"/>`),hide:Nl(`<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`),inspect:Nl(`<circle cx="10" cy="10" r="6.7"/><path d="m15 15 6 6M7 10h6M10 7v6"/>`)},Fl=J(`nombreJuego`).textContent.trim(),Il=!1,Ll,Rl,X,zl,Bl=0,Vl=e=>`+`+e+(e===1?` turno`:` turnos`),Hl=0,Ul=(Number(lr(`sellos`))||0)&7,Wl=Ul===7&&lr(`estacion`)===`invierno`,Gl=lr(`follaje`)===`lacar`?`lacar`:`bariloche`,Kl=`tarde`,Z,ql=new Map;function Jl(e){let t=ql.get(e);return t===void 0?e===`bosque`?yn(X):e===`monte`&&X.patron(e)===`deshielo`?21:e===`hosteria`||e===`mercado`||e===`refugio`?w(X.board,X.seed,e):e===`pueblo`?(X.seed+X.board.cells.size*37>>>0)%mt(e):Ee(X.board,X.seed,e):t}var Yl=new D,Xl=e=>Yl.leer(X,e),Zl=new WeakMap,Ql=Y(`giro`),Q=null,$l=!1,$=new Ml(J(`game`),J(`mar`),J(`fx`)),eu=$.camera,tu=J(`settings`),nu=J(`metas`),ru=[`port`,`home`,`map`],iu=document.querySelector(`nav`),au=document.querySelector(`main`),ou=ko(au,eu),su=J(`bautismo`),cu=J(`nombreLago`),lu=Y(`bautizar`),uu=matchMedia(`(max-width: 600px), (orientation: landscape) and (max-height: 550px), (pointer: coarse)`),du=J(`game`).getAttribute(`aria-label`),fu=new Map,pu=new Map,mu=0;function hu(e,t=2300){clearTimeout(mu),J(`toast`).hidden=!e,J(`toast`).textContent=e,e&&(mu=window.setTimeout(()=>{J(`toast`).hidden=!0},t))}function gu(){zl=fr(X,zl);let e=Ul;cn.forEach((e,t)=>{ue(X.logros,t)&&(Ul|=1<<t)}),e!==Ul&&sr(`sellos`,String(Ul)),X.puntos>Bl&&(Bl=X.puntos,sr(ur(`infinito`),String(Bl))),cr||hu(`El guardado local está desactivado`)}var _u=e=>`<img src="`+fu.get(e)+`" alt="`+V[e]+`">`,vu=new Map;function yu(e,t=!1,n=!1){let r=t?`recta`:n&&e===`monte`?`deshielo`:n&&e===`bosque`?`recta`:void 0;if(!r)return _u(e);let i=[Gl,e,r].join(`/`);if(!vu.has(i)){let t=document.createElement(`canvas`);Qn(t,e,Gl,r,r===`deshielo`?5:0,0,r===`deshielo`?21:0),vu.set(i,t.toDataURL())}let a=t?`Casas con calle`:e===`monte`?`Deshielo`:`Arroyo`;return`<img src="`+vu.get(i)+`" alt="`+a+`">`}function bu(e){Q&&Yu();let t=Ot[e-Ft.length-Ye.length];if(t){let{cantidad:e,celdas:n}=X.distancias[t];if(!n.length)return;eu.encuadrarObjetivo(n[n.length-1]),$.destacar(n,4800);let r=e===5?`Conectá el segundo caserío`:e+`/5 tramos`;hu(Vt[t].titulo+` · `+r,3400);return}if(e>=Ft.length){let t=Ye[e-Ft.length],n=Mt(X.board,t);if(!n.length)return;eu.encuadrarObjetivo(n[0]),$.destacar(n,4400);let r=Wt(t,n.length),i=t===`lago`&&n.length>=6&&!X.lago(n[0])?.nombre?` · Tocá el lago para nombrarlo`:r.puntos?` · +`+r.puntos+` pts`:``;hu(r.titulo+` · `+n.length+`/`+r.meta+i,3600);return}let n=Ft[e],r=X.regiones[e],i=Ze(X.board,r.inicio);eu.encuadrarObjetivo(i[0]),$.destacar(i,4400),hu([`Extendé el bosque`,`Sumá cerros`,`Conectá casas por calle`,`Extendé el lago`,`Separá las casas de la orilla 3 pasos`][e]+` · `+r.cantidad+`/`+n.meta+` · +50 pts`,3600)}var xu=ds(yu,e=>{e<3&&(Hl=e),Du(`objetivo`,e)},bu),Su=Y(`bandera`),Cu,wu=Xo(J(`logro`),_u,e=>Du(`objetivo`,e));function Tu(){if(!uu.matches)return;Su.classList.toggle(`nuevo`,!!Cu);let e=xu.metas.filter(e=>e.posibles.length).length+Number(Lo(X)),t=Q&&`kind`in Q?Q.premio:null,n=xu.metas.filter(e=>Po(e,t)).length+Number(!!t?.reto)+(t?.distancias.length??0),r=n||e;Su.hidden=X.fin,Su.classList.toggle(`listo`,n>0),Su.querySelector(`span`).textContent=n?`Listo`:e?`Ahora`:Cu?`Nuevo`:``,r?Su.dataset.aviso=n?`✓`:``:delete Su.dataset.aviso;let i=Cu?` · Nuevo objetivo, `+(Cu.ruta===3?X.reto?.titulo:xu.metas[Cu.ruta]?.titulo):``;Su.setAttribute(`aria-label`,`Objetivos`+i+(r?` · `+r+(n?` en la vista previa`:r===1?` disponible`:` disponibles`):``))}Su.onclick=()=>Du();function Eu(){let{puntos:e}=X;J(`intro`).hidden=X.moves!==0||!!Q||eu.currentView!==`map`,xu.actualizar(X,Gl,uu.matches||!!X.moves||!!Q,uu.matches),J(`score`).innerHTML=`<b>`+e+`</b><small>`+(uu.matches?`pts`:`puntos`)+`</small>`,J(`left`).innerHTML=`<span><b>∞</b><small>fichas</small></span>`,Y(`tarea`).title=`Ver puntaje`,Y(`tarea`).setAttribute(`aria-label`,e+` puntos · Fichas ilimitadas · Ver puntaje`)}function Du(e=`objetivo`,t){wu.cerrar(),e===`objetivo`&&(t!==void 0&&t<3&&(Hl=t),Cu=void 0,Tu()),xu.cerrar();let n=tu.open?tu.dataset.seccion:void 0;tu.close(),nu.classList.remove(`postal`),J(`otro`).hidden=!X.moves,J(`lista`).hidden=!1,J(`guardar`).hidden=J(`postal`).hidden=!0,J(`seguir`).textContent=`Seguir jugando`,zs({foto:ku,ampliar:Au,partida:X,zona:Gl,imagen:yu,localizar:bu,record:Bl,ruta:Hl,abrirRuta:t,metas:X.moves&&xu.metas.length?xu.metas:os(X),volverMenu:n?()=>{nu.close(),md(n===`ayuda`?`ayuda`:`principal`)}:void 0,editando:!!Q&&(`sector`in Q||!Q.premio),mostrarHueco:({pieza:e,celda:t,completa:n,vecinas:r,giroDeReto:i,rumbo:a})=>{if(n){Z=e;let n=i??a;n!==void 0&&Yl.restaurar(e,{rumbo:n,rot:0}),Zu(t);let o=X.calcular(t,e,n);$.destacar(o?.distancias[0]?.celdas??o?.recorrido??[t,...r],3200)}else Q&&Yu(),$.destacar([...r,t],4400),hu(`Reservá el hueco para `+V[e],3400);eu.encuadrarObjetivo(t)},previa:Q&&`kind`in Q?Q.premio:null,elegir:e=>{Hl=e}},e)}var Ou;function ku(){let e=X.nombres.size&&Mt(X.board,`lago`)[0],t=e?X.lago(e)?.nombre:``,n=[Gl,Wl,Kl,t].join(`/`);if(Ou?.mapa===X.board&&Ou.ambiente===n)return Ou.foto;let r=$.postal(t||Fl,X.puntos+` puntos · `+(Wl?`Invierno`:Gl===`lacar`?`Otoño`:`Verano`),X.fin||X.infinito,X.estrellas);return Ou={mapa:X.board,ambiente:n,foto:r},r}function Au(){Rs(),Q&&Yu();let e=J(`guardar`),t=J(`postal`);t.src=e.href=ku(),Y(`atras`).hidden=!1,Y(`atras`).onclick=()=>Du(`puntaje`),e.download=Fl.replace(/\s+/g,`-`)+`-`+X.puntos+`.jpg`,nu.classList.add(`postal`),t.hidden=e.hidden=!1,J(`otro`).hidden=J(`lista`).hidden=J(`otra`).hidden=J(`repetir`).hidden=!0,J(`titulo`).textContent=`Tu postal`,J(`seguir`).textContent=`Volver al mapa`,nu.scrollTop=0}function ju(){let e=new Set,t=new Map,r=X.abiertos.filter(n=>{let r=X.calcular(n,Z,Xl(Z).rumbo);if(r){let i=r.impedida?me(X,n,Z,r.giro)===void 0?-1:0:r.puntos;t.set(H(n),i),r.cierre&&e.add(H(n))}return!!r});$.opciones(r,t,ae(X.patron(Z))||X.estricto&&Z===`lago`?n(Z,X.patron(Z)):void 0,e)}function Mu(e,t){return`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-width="3.6">`+ie(e,t).map(e=>{let t=e*Math.PI/3,n=12+10*Math.cos(t),r=12-10*Math.sin(t);return`<path d="M12 12L`+n+` `+r+`"/>`}).join(``)+`<circle cx="12" cy="12" r="`+(e===`acceso`?4.6:2.4)+`" stroke="none" fill="currentColor"/></svg>`}var Nu=[`Glorieta`,`Cívico`,`Lanín`,`Capilla`,`Estanque`,`Estación`,`Pabellón`,`Reloj`,`Jardín`];function Pu(e){return X.infinito?ge(ut(e).map(e=>X.board.get(e)),X.board):void 0}function Fu(){if(!X.infinito||!X.mano.includes(`pradera`))return;let e=!1;for(let t of X.abiertos){let n=Pu(t);if(n?.agua.length)return`ribera`;n&&(e=!0)}if(e)return`empalme`}function Iu(e,t){if(!X.infinito)return``;let n=ut(e).map(e=>X.board.get(e)),{ocupados:r,agua:i,caminos:a}=nn(n);if(r<3)return``;if(ge(n,X.board))return Lu();let o=P(X,e,t,Yl);return o?`Probá `+(pu.get(o.tipo)?.querySelector(`span`)?.textContent||V[o.tipo])+(o.girar?` y girá`:``):r<6?``:i.length?`Esperá un Lago abierto`:a.length===1?`Buscá un acceso`:a.length===2?a[1]-a[0]===3?`Buscá una recta`:`Buscá una curva`:a.length?`Buscá un cruce`:`Buscá una ficha sin salidas`}function Lu(){let e=Fu();return e===`ribera`?`Probá con Ribera`:e?`Probá con Empalme`:`Esperá una Pradera`}function Ru(){!X.fin&&!X.mano.includes(Z)&&(Z=X.mano[0]);let e=J(`pieces`);od();for(let e of X.mano){let t=pu.get(e),r=X.patron(e),{rumbo:i,rot:a}=Xl(e),o=i??ye(r),s=Jl(e);if(e===`soto`){let e=t.querySelector(`span`),n=Ce[s];e.textContent=!uu.matches&&n.length<=13?n:Nu[s],e.style.fontSize=uu.matches?`clamp(11px, var(--card) / 5.8, 14px)`:`min(16px, var(--card) / 6.9)`}let c=e===`pradera`?Fu():void 0,l=c===`ribera`?`Ribera`:c===`empalme`?`Empalme`:``;e===`monte`&&(t.querySelector(`span`).textContent=r===`deshielo`?`Deshielo`:V[e]),e===`pradera`&&(t.querySelector(`span`).textContent=l||V[e]);let u=[Gl,r,c,o,a,s].join(`-`),d=t.querySelector(`canvas`);if(t.dataset.llave!==u){t.dispatchEvent(new Event(`actualizar`)),Qn(d,e,Gl,c??r,o,c?0:a,s),t.dataset.llave=u,t.dataset.miniatura=d.toDataURL();let n=c===`ribera`?`Ribera · Une agua y camino`:c===`empalme`?`Empalme rural`:f(e,r);e===`bosque`&&(t.querySelector(`span`).textContent=s<=5?kn(s):`Mixto`);let i=e===`bosque`?kn(s):e===`soto`?Ce[s]:``;t.setAttribute(`aria-label`,V[e]+(i?` · `+i:``)+(n?` · `+n:r===`libre`?` · Sin salidas`:``)),t.title=t.getAttribute(`aria-label`)}let p=t.querySelector(`i`);p.hidden=!c&&!ae(r),p.hidden||(p.dataset.red=c===`ribera`?`agua`:n(e,r),p.dataset.dibujo!==u&&(p.innerHTML=c===`ribera`?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M3 16q2 3 5 0t5 0 6 0M3 20q2 3 5 0t5 0 6 0"/><path d="M2 12q10-16 20 0M6 8v4m12-4v4" stroke="#ffe39a"/></svg>`:Mu(c?`cruce`:r,o),p.dataset.dibujo=u))}e.dataset.actual!==X.mano.join(`-`)&&(e.replaceChildren(...X.mano.map(e=>pu.get(e))),e.dataset.actual=X.mano.join(`-`));for(let[e,t]of pu)t.setAttribute(`aria-pressed`,String(e===Z)),t.title=t.getAttribute(`aria-label`)+(e===Z&&!uu.matches?` · Tocá de nuevo para girar`:``),t.classList.toggle(`nueva`,X.nuevas.includes(e))}var zu=J(`game`),Bu,Vu,Hu=!1;function Uu(){Bu=Vu=void 0,Hu=!1,delete zu.dataset.cursor,delete zu.dataset.vista,$.quitarFoco()}function Wu(e){if(!Bu||!Hu&&Vu?.visible)return;if($l||X.fin||Q||tu.open||nu.open)return Uu();if(xu.abierto||eu.busy)return;let{arrastre:t}=Bu;if(Hu){Hu=!1;let n=$.pick(Bu),r=n?.cell,i=r&&wt(X.board.get(r)?.def),a=!!i,o=r&&!a&&!!X.calcular(r,Z,Xl(Z).rumbo);if(!r||!o&&(!a||t)){t&&(t.hidden=!1),Uu();return}let s=H(r)+`/`+(i??Z)+`/`+(n?.casa?.sector??``);if(zu.dataset.cursor=o?`colocar`:i&&mt(i)>1?`editar`:`mirar`,Vu?.clave===s){if(Vu.visible)return}else $.quitarFoco(),a&&delete zu.dataset.vista,t&&(t.hidden=!1),Vu={clave:s,cell:r,tipo:i??Z,casa:n?.casa,ocupada:a,desde:e,visible:!1}}if(!Vu||e-Vu.desde<(Vu.ocupada?135:t?20:48))return;let{cell:n,tipo:r,ocupada:i}=Vu;if(i)$.mirar(n,r,void 0,void 0,Vu.casa);else{let e=X.calcular(n,r,Xl(r).rumbo);if(!e)return Uu();zu.dataset.vista=`true`,$.mirar(n,r,X.preview(n,r,Jl(r),Xl(r).rumbo,Xl(r).rot),e,void 0,Ku(n,r,e)),t&&(t.hidden=!0)}Vu.visible=!0}function Gu(e,t){if(e.pointerType!==`mouse`||!t&&e.buttons)return Uu();Bu={x:e.clientX,y:e.clientY,arrastre:t},Hu=!0}zu.addEventListener(`pointermove`,e=>Gu(e));for(let e of[`pointerleave`,`pointercancel`,`wheel`])zu.addEventListener(e,Uu);window.addEventListener(`blur`,Uu),window.addEventListener(`keydown`,e=>{/^[123rg]$/i.test(e.key)||Uu()}),document.addEventListener(`visibilitychange`,Uu);function Ku(e,t,n){if(!X.actualizada)return``;if(n.impedida){let r=me(X,e,t,n.giro),i=n.aguaCortada&&n.viaCortada?`agua y camino`:n.aguaCortada?`el arroyo`:`el camino`;return r===void 0?Iu(e,t)||(n.anillo?`Cerrá el arroyo con un lago`:n.aguaCortada&&n.viaCortada?`El agua y el camino se cruzan`:n.aguaCortada?`Acá se corta el arroyo`:`Acá se corta el camino`):X.calcular(e,t,r)?.encajes?`Girá para unir `+i:`Girá para dejar paso`}if(n.distancias.length)return Vt[n.distancias[0].tipo].titulo+` ✓`;if(n.cierre)return n.cierre.agua.length?`Ribera · Agua y camino`:`Empalme rural`;if(n.hitos.length)return n.hitos[0].titulo+` ✓`;if(n.estrenos.length)return Re[n.estrenos[0]].titulo+` ✓`;if(n.pedidos.length)return n.pedidos.length===1?`Pedido ✓`:n.pedidos.length+` pedidos ✓`;if(n.reto&&X.reto)return X.reto.titulo+` ✓`;if(n.recorrido&&X.reto&&n.recorrido.length>X.reto.cantidad)return X.reto.titulo+` · `+n.recorrido.length+`/`+X.reto.meta;if(n.medidas)for(let e of Ot){let t=n.medidas[e].cantidad;if(t>X.distancias[e].cantidad)return Vt[e].titulo+` · `+(t===5?`Falta el otro caserío`:t+`/5`)}if(n.desembocaduras&&X.estricto)return`Desembocadura`;if(n.patron===`deshielo`)return`Deshielo`;if(n.patron===`vertiente`)return t===`bosque`?`Naciente`:`Poza con arroyo`;let r=n.bloqueados.find(e=>!X.logros[e]),i=g(n.patron);if(i>1&&(r!==void 0||n.cortes))for(let r=0;r<i;r++){if(r===n.giro)continue;let i=X.calcular(e,t,r);if(i?.nuevos||i?.pedidos.length)return`Girá para `+(i.nuevos?Re[i.estrenos[0]].titulo:`el pedido`)}if(r===1)return`Faltan calles a la Plaza`;if(r===2)return`Falta calle al Muelle`;if(r!==void 0)return`Corte en el trío`;if(n.puente)return`Enlace doble`;if(n.avanceMapa){let{zona:e,total:t,meta:r}=n.avanceMapa;return He[e]+` · `+t+`/`+r}return X.infinito&&t===`lago`&&n.tamano>1?`Lago · `+n.tamano+` fichas`:t===`pueblo`&&n.paisaje?`Barrio · +`+n.paisaje+` pts`:n.patron===`acceso`&&!n.servicios?`Calle al patio`:n.servicios&&!n.cortes?n.servicios===1?`Casa conectada`:n.servicios+` conectadas`:cs(X,t)}function qu({cell:e,kind:t,design:n,premio:r}){let i=r?X.preview(e,t,n,Xl(t).rumbo,Xl(t).rot):X.previewDesign(e,n),a=i.get(e);$.sync(i,Gl,[],e),$.propuesta=r??void 0;let o=t===`monte`,s=t===`soto`?b(X.board,r?void 0:e):void 0,c=s?s.length:o?6:mt(t),l=s?s.indexOf(n):n%c;J(`perfil`).textContent=$.nombre(e);let u=Y(`reroll`);u.hidden=c===1,u.title=`Otro diseño de `+(r?.patron===`ribera`?`Ribera`:V[t])+` · `+(l+1)+` de `+c,u.setAttribute(`aria-label`,u.title+` · `+J(`perfil`).textContent),u.title+=` (V)`;let d=Y(`cota`);if(d.hidden=!o,o){let e=Math.floor(n/6),t=nr(a,i),r=[`Auto`,`Baja`,`Media`,`Alta`];J(`alturaCerro`).textContent=r[e],d.title=`Cambiar altura · `+(e?r[e]:`Automática (`+r[t].toLowerCase()+`)`),d.setAttribute(`aria-label`,d.title),d.dataset.nivel=String(t)}if(!r){Y(`accept`).disabled=i===X.board;let n=X.infinito&&t===`lago`&&X.lago(e);if(n&&n.total>=6){J(`delta`).hidden=!0,lu.hidden=!1,lu.textContent=n.nombre?`Renombrar`:`Poner nombre`;return}J(`delta`).innerHTML=`<b>Diseño</b><small>Sin costo</small>`,uu.matches&&(t===`pueblo`||t===`bosque`||t===`soto`)&&(J(`delta`).textContent=$.nombre(e)+` · Sin costo`);return}$.destacar(r.impedida?[]:xt(i,e,r),0);let f=Ku(e,t,r);Ql.classList.toggle(`sugerido`,f.startsWith(`Girá`)),r.reto&&J(`recetas`).querySelector(`.retoPaisaje`)?.classList.add(`lista`);for(let e of r.estrenos)J(`recetas`).children[e%3]?.classList.add(`lista`);for(let e of r.pedidos)J(`recetas`).children[e.ruta]?.classList.add(`lista`);if((X.moves||uu.matches)&&ju(),r.impedida){let e=Y(`accept`);e.disabled=!0,e.title=f,e.setAttribute(`aria-label`,`No encaja · `+f),J(`accion`).textContent=`No encaja`,J(`delta`).textContent=f;return}if(uu.matches){let i=r.patron===`ribera`?$.nombre(e):Qo(r,f)||(t===`bosque`?kn(n):t===`soto`?Ce[n]:``);J(`delta`).hidden=!i,J(`delta`).textContent=i,J(`ganancia`).textContent=`+`+r.puntos+` pts`,Y(`accept`).setAttribute(`aria-label`,`Colocar `+(r.cierre?$.nombre(e):V[t])+` · `+r.puntos+` puntos`);return}let p=[...new Set(r.esquinas)].map(e=>Re[e].titulo).join(` + `),m=r.cumplidos[0]??r.progreso[0],h=m===void 0?``:Ft[m].titulo+` `+r.regiones[m].cantidad+`/`+Ft[m].meta,g=r.extra?Vl(r.extra):r.cortes?r.cortes===1?`1 corte`:r.cortes+` cortes`:r.cumplidos.length>1?r.cumplidos.length+` regiones`:r.cumplidos.length===1?Ft[r.cumplidos[0]].titulo+` ✓`:r.encajes>1?r.encajes+` enlaces`:r.fusion?`Fusión`:h||(r.encajes?`Encaje`:r.paisaje?`Paisaje`:r.esquinas.length>1?r.esquinas.length+` tríos`:p||rs(a,i)||(r.iguales?r.iguales+(r.iguales===1?` unión`:` uniones`):V[t])),_=f?f+(r.extra?` · `+Vl(r.extra):``):g;J(`delta`).innerHTML=`<b>+`+r.puntos+` pts</b><small>`+_+`</small>`}lu.onclick=()=>{if(!Q||!(`kind`in Q)||Q.premio)return;let e=X.lago(Q.cell);if(!e||e.total<6)return;eu.frenar();let t=Wt(`lago`,e.total);J(`tamLago`).textContent=e.total+` fichas · `+t.titulo+` a las `+t.meta,cu.value=e.nombre,cu.oninput=()=>{let t=cu.value.trim();Y(`guardarNombre`).textContent=!t&&e.nombre?`Quitar nombre`:`Guardar`,Y(`guardarNombre`).disabled=t===e.nombre},cu.dispatchEvent(new Event(`input`)),su.showModal(),cu.select()},Y(`cancelarNombre`).onclick=()=>su.close(),J(`formLago`).onsubmit=e=>{e.preventDefault(),Q&&`kind`in Q&&!Q.premio&&X.nombrar(Q.cell,cu.value)&&(su.close(),dr.play(`place`),Yu(),gu())};function Ju(){lu.hidden=!0,Cu&&X.board!==Cu.mapa&&(Cu=void 0),(Q||!Cu)&&wu.cerrar(),$.invierno=Wl,Ru(),Eu();for(let e of J(`recetas`).querySelectorAll(`.lista`))e.classList.remove(`lista`);Ql.classList.remove(`sugerido`);let e=Q&&`sector`in Q?Q:null;iu.hidden=!!Q;let t=Q&&`kind`in Q&&!Q.premio;J(`pieces`).hidden=X.fin||!!e||!!t||uu.matches&&!!Q,J(`result`).hidden=!X.fin,J(`preview`).hidden=!Q,J(`preview`).classList.toggle(`altura`,!!e),J(`preview`).classList.toggle(`impedida`,!!(Q&&`premio`in Q&&Q.premio?.impedida)),J(`dock`).classList.toggle(`editando`,!!Q);let n=Q&&`kind`in Q&&Q.premio?`Colocar`:`Aplicar`;J(`accion`).textContent=n,J(`ganancia`).textContent=``,Y(`accept`).setAttribute(`aria-label`,n),Y(`accept`).title=n;for(let t of[`lower`,`higher`,`count`,`inspect`])J(t).hidden=!e;if(J(`delta`).hidden=!!e,Y(`accept`).disabled=!1,Y(`undo`).disabled=!X.canUndo,Y(`redo`).disabled=!X.canRedo,e){let{cell:t,sector:n,pisos:r,inicial:i}=e;J(`giro`).hidden=J(`reroll`).hidden=J(`cota`).hidden=!0;let a=e.nombre+` · `+r+(r===1?` piso`:` pisos`);J(`count`).textContent=uu.matches?a:String(r),J(`count`).title=a,Y(`lower`).disabled=r<=1,Y(`higher`).disabled=r>=4,Y(`accept`).disabled=r===i,$.sync(X.previewFloor(t,n,r),Gl,[],t,n)}else Q&&`kind`in Q?qu(Q):($.sync(X.board,Gl),!$l&&!X.fin&&ju());Tu(),Uu()}function Yu(e){Yl.clear(),ql.clear(),e&&(Z=e.pieza,ql.set(Z,e.design),Yl.restaurar(Z,e.giro)),Q=null,hu(``),Ju()}function Xu(e){if(!X.fin&&X.mano.includes(e)){if(wu.cerrar(),Uu(),Z=e,dr.play(`tap`),hu(``),Q&&`kind`in Q&&!Q.premio&&Yu(),Q&&`kind`in Q){let t=X.calcular(Q.cell,e,Xl(e).rumbo);Q=t?{cell:Q.cell,kind:e,design:Jl(e),premio:t}:null,Ju()}else Q||(Ru(),ju());!Q&&e===`pradera`&&Fu()&&hu(`Buscá el aro azul · En otro lugar es Pradera`,2300),uu.matches||(!Q&&e===`faro`&&hu(`Faro junto a un lago`),!Q&&e===`linde`&&hu(X.actualizada&&!X.logros[2]?`Puerto · Calle al Muelle junto al Lago`:`Muelle junto a un lago libre`),!Q&&e===`soto`&&hu(X.actualizada&&!X.logros[1]?`Centro · Dos calles hacia la Plaza`:`Plaza junto a las casas`))}}function Zu(e){let t=X.calcular(e,Z,Xl(Z).rumbo);if(t)hu(``),Q={cell:e,kind:Z,design:Jl(Z),premio:t},dr.play(`tap`),Ju();else{dr.play(`no`);let t=Iu(e,Z);if(t)return hu(t);hu(Z===`faro`?`Buscá una orilla libre`:Z===`linde`?`Elegí un lago sin muelle`:Z===`soto`?`Buscá un lugar junto a las casas`:`Tocá un hueco junto al mapa`)}}function Qu(e){Q={nombre:d(e),cell:e.cell,sector:e.sector,inicial:e.pisos,pisos:e.pisos,esquina:e.esquina},hu(``),dr.play(`tap`),Ju()}function $u(e){if(!Q||!(`sector`in Q))return;let t=Q.pisos+e;t<1||t>4||(Q.pisos=t,dr.play(`tap`),Ju())}function ed(){if(!Q)return;if(`sector`in Q){X.setFloor(Q.cell,Q.sector,Q.pisos)&&(dr.play(`place`),gu()),Yu();return}let{cell:e,kind:t,design:n,premio:r}=Q;if(!r){X.setDesign(e,n)&&(dr.play(`place`),gu()),Yu();return}if(X.bloqueada(r))return;let i=X.reto,a=Ul,o=Xl(t);if(!X.place(e,t,n,o.rumbo,o.rot))return Yu();uu.matches&&Zl.set(X.board,{pieza:t,design:n,giro:o}),Z=X.mano[0]??`pueblo`,Yu(),gu(),eu.ajustar(),$.onda(e,t),dr.play(r.reto||r.esquinas.length||r.pedidos.length||r.cumplidos.length||r.hitos.length||r.distancias.length||r.puente?`reward`:`place`);let s=Zo(X,r,e,xu.metas,i);matchMedia(`(prefers-reduced-motion: reduce)`).matches||J(`score`).animate([{transform:`scale(1.22)`},{transform:`scale(1)`}],{duration:370});let c=X.cuencas&&Ot.find(e=>X.board.cells.size===Vt[e].desde&&!X.distancias[e].completo);if(c&&hu(`Nuevo recorrido en Objetivos · `+Vt[c].titulo,3900),s){$.celebrar(s.celdas),s.siguiente?(s.siguiente.r<3&&(Hl=s.siguiente.r),Cu={mapa:X.board,ruta:s.siguiente.r},Tu()):s.reto?(Cu={mapa:X.board,ruta:3},Tu()):r.estrenos.length&&(Hl=r.estrenos[0]%3);let e=Ul===a?X.nuevas.length?`Desbloqueaste `+X.nuevas.map(e=>V[e]).join(` y `):r.hitos.some(e=>e.zona===`lago`&&e.meta===6)?`Tocá el lago para nombrarlo`:r.reto&&i&&s.nombres.length===1?`+`+Fe(i)+` pts`:`+`+r.puntos+` pts`+(r.extra?` · `+Vl(r.extra):``):Ul===7?`Invierno`:`Sello de `+cn.find((e,t)=>(Ul^a)&1<<t),t=(eu.area.top+eu.area.bottom)*.5,n=s.celdas.reduce((e,t)=>e+eu.project(En(t)).y,0)/s.celdas.length;wu.mostrar(s,e,n<t);return}if(X.reto&&X.reto.desde!==i?.desde&&!X.nuevas.length){Cu={mapa:X.board,ruta:3},Tu(),wu.presentar(X.reto);return}if(c&&!X.nuevas.length)return;if(uu.matches){X.nuevas.length&&hu(`Desbloqueaste `+X.nuevas.map(e=>V[e]).join(` y `));return}let l=[...new Set(r.esquinas.map(e=>Re[e].titulo))].join(` + `)||(r.puente?`Enlace doble`:r.servicios===1?`Casa conectada`:r.servicios?r.servicios+` casas conectadas`:``);if(!l&&Z===`linde`&&hu(X.actualizada&&!X.logros[2]?`Puerto · Calle al Muelle junto al Lago`:`Muelle junto a un lago libre`),!l&&Z===`faro`&&hu(`Faro junto a un lago`),!l&&Z===`soto`&&hu(X.actualizada&&!X.logros[1]?`Centro · Dos calles hacia la Plaza`:`Plaza junto a las casas`),l&&!X.nuevas.length&&a===Ul&&hu(l+` +`+r.puntos+` pts`+(r.extra?` · `+Vl(r.extra):``)),X.nuevas.length){let e=X.nuevas.map(e=>V[e]).join(` y `);hu((l?l+` → `:`Nueva ficha · `)+e+(r.extra?` · `+Vl(r.extra):``),3200)}if(!l&&(r.fusion||r.progreso.length)){let e=r.progreso[0];hu(r.fusion?`Fusión · +`+r.puntos+` pts`:Ft[e].titulo+` · `+X.regiones[e].cantidad+`/`+Ft[e].meta,1450)}}function td(){if(Q)return Yu();let e=uu.matches?Zl.get(X.board):void 0;X.undo()&&(Z=X.mano[0],dr.play(`undo`),Yu(e),X.moves||eu.map(),gu())}function nd(){eu.frenar(),tu.close(),nu.close(),wu.cerrar(),xu.cerrar(),Uu(),Q=null,hu(``),au.hidden=!0,Y(`show`).hidden=!0,Il=!1,cancelAnimationFrame(Rl),Ll()}function rd(){tu.close(),nu.close(),X=Dt.infinita(X.seed,X.reparto),Hl=0,Z=X.mano[0],Yu(),gu(),eu.map(),dr.play(`rotate`)}function id(e,t){let n,r,i=!1,a=(e,a)=>{if(!n||e.pointerId!==n.pointer)return;let o=n;if(n=void 0,!r)return;r.remove(),r=void 0,i=!0;let s=!a&&document.elementFromPoint(e.clientX,e.clientY)===zu?$.pick({x:e.clientX,y:e.clientY}):null;s&&(!uu.matches||s.marcada)&&X.calcular(s.cell,t)?Zu(s.cell):(Z=o.prev,Q=o.plan,Ju())};e.onpointerdown=t=>{t.isPrimary&&t.button===0&&!X.fin&&(i=!1,n={pointer:t.pointerId,x:t.clientX,y:t.clientY,prev:Z,plan:Q},e.setPointerCapture(t.pointerId))},e.onpointermove=i=>{if(!n||n.pointer!==i.pointerId)return;let a=i.clientX,o=i.clientY;if(!r){if(Math.hypot(a-n.x,o-n.y)<10)return;Q&&(Q=null,Ju()),Xu(t),hu(``),r=document.createElement(`img`),r.className=`volando`,r.src=e.dataset.miniatura??fu.get(t),r.alt=``,document.body.append(r)}i.pointerType===`mouse`&&Gu(i,r),r.style.transform=`translate(`+a+`px,`+o+`px) translate(-50%,-106%)`},e.onpointerup=e=>a(e,!1),e.onpointercancel=e.onlostpointercapture=e=>a(e,!0),document.addEventListener(`pointerdown`,t=>{if(n&&t.pointerId!==n.pointer){let r=n.pointer;e.hasPointerCapture(r)&&e.releasePointerCapture(r),i=!0,t.pointerType===`touch`&&(t.preventDefault(),t.stopPropagation())}},!0),e.onclick=e=>{i&&e.detail!==0||(t===Z&&!uu.matches?sd(e.shiftKey?-1:1):Xu(t))}}for(let e of Object.keys(V)){let t=document.createElement(`canvas`);Qn(t,e,Gl),fu.set(e,t.toDataURL());let n=document.createElement(`button`);n.id=e,n.append(t);let r=document.createElement(`span`);r.textContent=V[e],n.append(r);let i=document.createElement(`i`);i.className=`traza`,i.setAttribute(`aria-hidden`,`true`),i.hidden=!0,n.append(i),n.dataset.llave=Gl+`-`,er(n,t,e,()=>Gl,()=>e===`pradera`?Fu()??X.patron(e):X.patron(e),()=>Xl(e).rumbo,()=>Xl(e).rot,()=>Jl(e)),id(n,e),pu.set(e,n)}for(let e of ru)Y(e).innerHTML=Pl[e],Y(e).onclick=()=>{dr.play(`tap`),eu[e]()};for(let[e,t]of Object.entries({menu:W(`menu`),undo:W(`undo`),lower:W(`minus`),higher:W(`plus`),cancel:W(`close`),accept:W(`check`)+`<span class="soloMovil" id="accion"></span><span class="soloMovil" id="ganancia"></span>`,reroll:W(`dice`)+`<span id="perfil"></span>`,close:W(`close`),volver:W(`close`),inspect:Pl.inspect,light:Pl.tarde,hide:Pl.hide,show:Pl.hide,redo:W(`undo`)+`Rehacer`}))Y(e).innerHTML=t;for(let e of Array.from(document.querySelectorAll(`button[aria-label]`)))e.title=e.getAttribute(`aria-label`);Y(`light`).onclick=()=>{Kl=Kl===`tarde`?`noche`:Kl===`noche`?`dia`:`tarde`,Y(`light`).innerHTML=Pl[Kl],document.body.dataset.light=Kl,$.setLight(Kl),dr.play(`rotate`)},Y(`undo`).onclick=td,Y(`redo`).onclick=()=>{X.redo()&&(gu(),Yu(),dr.play(`place`),eu.ajustar()),tu.close()},Y(`lower`).onclick=()=>$u(-1),Y(`higher`).onclick=()=>$u(1),Y(`inspect`).onclick=()=>$.zoomCasa();function ad(e,t=1){if(!(!Q||!(`kind`in Q)||mt(Q.kind)<2||e&&Q.kind!==`monte`)){if(Q.kind===`soto`){let e=b(X.board,Q.premio?void 0:Q.cell);Q.design=e[(e.indexOf(Q.design)+t+e.length)%e.length]}else Q.design=e?Xe(Q.design):rt(Q.kind,Q.design,t);Q.premio&&ql.set(Q.kind,Q.design),dr.play(`rotate`),Ju()}}Y(`reroll`).onclick=e=>ad(!1,e.shiftKey?-1:1);function od(){if(Ql.hidden=X.fin||!(!Q||`kind`in Q&&Q.premio),Ql.hidden)return;if(!Q&&uu.matches)Ql.parentElement!==iu&&iu.append(Ql);else{let e=J(Q?`cota`:`hide`);Ql.nextElementSibling!==e&&e.before(Ql)}let e=Q&&`kind`in Q?Q.premio:null,{pasos:t,indice:n}=Yl.leer(X,Z,e?.giro);if(e?.cierre){Ql.setAttribute(`aria-label`,`Cambiar diseño conservando las conexiones`),Ql.title=`Cambiar diseño (R)`,Ql.classList.add(`encaja`);return}let r=f(Z,X.patron(Z))||V[Z],i=n<0?`Sin borde mixto`:n+1+` de `+t,a=`Girar ficha · `+r+` · `+i;Ql.setAttribute(`aria-label`,a),Ql.title=a+` (R / Shift + R)`,Ql.classList.toggle(`encaja`,!!e?.encajes&&!e.cortes),J(`marcaGiro`).setAttribute(`transform`,`rotate(`+-60*Math.max(0,n)+` 12 12)`)}function sd(e=1){if(X.fin||$l||tu.open||nu.open||Q&&(!(`kind`in Q)||!Q.premio))return;let t=Bu,n=Q&&`kind`in Q?Q:null;if(n?.premio?.cierre)return ad(!1,e);let r=Z===`pueblo`&&X.estricto&&ae(X.patron(Z)),i=n?.premio&&(r||n.premio.impedida)?me(X,n.cell,Z,n.premio.giro,e):void 0;if(r&&n?.premio&&!n.premio.impedida&&i===void 0)ad(!1,e),hu(`Calle fija · Cambiaron las casas`,1400);else if(i===void 0?Yl.girar(X,Z,e,n?.premio?.giro):Yl.restaurar(Z,{rumbo:i,rot:0}),dr.play(`rotate`),hu(``),n?(n.premio=X.calcular(n.cell,Z,Xl(Z).rumbo),Ju()):(Uu(),Ru(),ju(),t&&(t.arrastre&&(t.arrastre.src=pu.get(Z).dataset.miniatura),Bu=t,Hu=!0)),!matchMedia(`(prefers-reduced-motion: reduce)`).matches){let t={duration:205,easing:`cubic-bezier(.16,.78,.25,1)`};Ql.querySelector(`svg`).animate([{rotate:60*e+`deg`},{rotate:`0deg`}],t),pu.get(Z).querySelector(`canvas`).animate([{rotate:12*e+`deg`,translate:`0 -4px`},{rotate:`0deg`,translate:`0 0`}],t)}}Ql.onclick=e=>sd(e.shiftKey?-1:1),Y(`cota`).onclick=()=>ad(!0);var cd;J(`dock`).addEventListener(`click`,e=>{uu.matches&&e.detail&&(cd&&es(cd,e)?(e.stopPropagation(),e.preventDefault()):cd=e.target.closest(`#accept, #cancel`)?e:void 0)},!0),Y(`cancel`).onclick=()=>Yu(),Y(`accept`).onclick=ed;function ld(e){$l=e,au.hidden=e,Y(`show`).hidden=!e,Yu()}Y(`hide`).onclick=()=>ld(!0),Y(`show`).onclick=()=>ld(!1);function ud(){Y(`sound`).innerHTML=W(dr.active?`audio`:`mute`)+(dr.active?`Silenciar`:`Activar sonido`)}Y(`sound`).onclick=()=>{dr.toggle(),ud()};var dd={principal:`Pausa`,ajustes:`Ajustes`,ayuda:`Cómo jugar`,question:`¿Reiniciar el mapa?`},fd={menuAtras:Nl(`<path d="m15 5-7 7 7 7"/>`),reinicio:Nl(`<path d="M4 10a8 8 0 1 1 1 6M4 4v6h6"/>`),irInicio:Pl.port,rules:Su.querySelector(`svg`).outerHTML,verPuntos:Nl(`<path d="m12 2.5 3 6 6.7.9-4.8 4.7 1.1 6.7-6-3.1-6 3.1 1.1-6.7-4.8-4.7 6.7-.9Z"/>`),ajustar:Nl(`<path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>`),como:W(`help`)};for(let[e,t]of Object.entries(fd))Y(e).insertAdjacentHTML(`afterbegin`,t);function pd(e){tu.dataset.seccion=e;for(let t of Object.keys(dd))J(t).hidden=t!==e;J(`menuAtras`).hidden=e===`principal`,J(`nombreJuego`).textContent=dd[e],tu.scrollTop=0,tu.open&&J(e===`question`?`back`:`nombreJuego`).focus({preventScroll:!0})}function md(e=`principal`){eu.frenar(),wu.cerrar(),xu.cerrar(),gd(),ud();let t=X.objetivosGanados.length;J(`metaMenu`).textContent=t===1?`1 cumplido`:t+` cumplidos`,J(`puntosMenu`).textContent=X.puntos+` pts`,J(`puntosTitulo`).textContent=X.fin?`Resultado`:`Puntaje`,J(`continuar`).innerHTML=Nl(`<path fill="currentColor" d="M6 4v16l13-8Z"/>`)+(X.fin?`Ver mi mapa`:`Reanudar`),J(`saved`).textContent=`Guardado local desactivado`,J(`saved`).hidden=cr,Y(`reinicio`).disabled=!X.moves&&!X.canRedo&&!Q,pd(e),tu.showModal(),J(`nombreJuego`).focus({preventScroll:!0})}function hd(){J(`avisoReinicio`).textContent=`Volvés al inicio con el mismo reparto.`,J(`conserva`).textContent=`Se borra este mapa. Conservás tu récord y tus demás partidas.`,J(`reset`).textContent=`Reiniciar`,Y(`reset`).onclick=rd,pd(`question`)}Y(`menu`).onclick=()=>md(),Y(`continuar`).onclick=Y(`close`).onclick=()=>tu.close(),Y(`menuAtras`).onclick=Y(`back`).onclick=()=>pd(`principal`),Y(`reinicio`).onclick=hd,Y(`irInicio`).onclick=Y(`inicioFinal`).onclick=nd,Y(`ajustar`).onclick=()=>pd(`ajustes`),Y(`como`).onclick=()=>{let e=(e,t,n)=>`<div><span aria-hidden="true">`+e+`</span><span><b>`+t+`</b>`+n+`</span></div>`;J(`gestos`).innerHTML=e(_u(`bosque`),`Probá una ficha`,uu.matches?`Tocá un + y confirmá con Colocar.`:`Elegí un hueco y confirmá con otro clic.`)+e(W(`turn`),uu.matches?`Girá la ficha`:`Girá con R`,X.trazado?`Uní caminos con caminos y agua con agua.`:`Acomodá la ficha antes de colocarla.`)+e(W(`agua`),`Ribera`,`En huecos difíciles, la Pradera une agua y camino o completa un empalme de calles.`)+e(W(`dice`),uu.matches?`Cambiá el diseño`:`Cambiá el diseño con V`,`El dado conserva las conexiones.`)+e(fd.rules,`Mirá los objetivos`,uu.matches?`La bandera muestra qué te falta.`:`Abrí una ruta para ver qué te falta.`)+e(W(`orbit`),`Mové el mapa`,uu.matches?`Arrastrá con un dedo. Con dos, girá o acercá.`:`Arrastrá o usá WASD. Con Ctrl + arrastre, girá e incliná la cámara. Usá la rueda para el zoom.`),pd(`ayuda`)},Y(`practicaMenu`).onclick=()=>Du(`practica`),tu.oncancel=e=>{tu.dataset.seccion!==`principal`&&(e.preventDefault(),pd(`principal`))};function gd(){for(let e of[`bariloche`,`lacar`,`invierno`])Y(e).setAttribute(`aria-pressed`,String((Wl?`invierno`:Gl)===e));Y(`invierno`).disabled=Ul!==7;let e=cn.filter((e,t)=>Ul&1<<t).length;Y(`invierno`).innerHTML=Ul===7?`Invierno`:`Invierno<small>`+e+`/3 sellos</small>`}for(let e of[`bariloche`,`lacar`,`invierno`])Y(e).onclick=()=>{if(tu.close(),Wl=e===`invierno`,e!==`invierno`){Gl=e;for(let e of[`bosque`,`monte`,`turbal`,`pradera`]){let t=document.createElement(`canvas`);Qn(t,e,Gl),fu.set(e,t.toDataURL())}sr(`follaje`,e)}sr(`estacion`,e),Ju()};for(let e of[`tarea`,`result`,`verPuntos`])Y(e).onclick=()=>Du(`puntaje`);Y(`rules`).onclick=()=>Du(),Y(`otro`).onclick=Au,Y(`seguir`).onclick=Y(`volver`).onclick=()=>nu.close();for(let e of[tu,nu])e.onclick=t=>{if(t.target!==e)return;let n=e.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&e.close()};function _d(e){if($l||X.fin||tu.open||nu.open||xu.abierto)return;let t=$.pick(e);if(!t){Q?Yu():hu(`Elegí un espacio marcado`);return}if(Q&&`sector`in Q){t.casa?.esquina===Q.esquina?$u(1):Yu();return}if(Q&&!Q.premio&&H(t.cell)!==H(Q.cell))return Yu();let n=$o(uu.matches,!!t.marcada,!!Q&&H(t.cell)===H(Q.cell));if(n!==`conservar`){if(n===`confirmar`)return ed();if(X.board.get(t.cell)){if(Q)Yu();else if(t.casa)Qu(t.casa);else{let e=X.board.get(t.cell),n=wt(e.def);if(mt(n)===1)return hu(V[n]);Q={cell:t.cell,kind:n,design:M(e.def),premio:null},hu(``),dr.play(`tap`),Ju()}}else{if(n===`sin marca`&&!Pu(t.cell))return hu(Iu(t.cell,Z)||`Tocá un + para probar`,1800);Zu(t.cell)}}}eu.bind(zu,_d,e=>{if(!uu.matches)return!1;_d(e)}),addEventListener(`keyup`,e=>eu.tecla(e.key,!1)),addEventListener(`keydown`,e=>{if(!(!Il||tu.open||nu.open||su.open)&&!(e.isComposing||e.target instanceof HTMLElement&&(e.target.isContentEditable||e.target.matches(`input, textarea, select`)))){if(/^[wasd]$/i.test(e.key)){if(xu.abierto||e.altKey||e.metaKey||e.ctrlKey)return;e.preventDefault(),e.repeat||eu.tecla(e.key,!0)}else if(xu.abierto&&e.key===`Escape`)xu.cerrar(!0);else if(e.key===`Escape`)$l?ld(!1):Q?Yu():(e.preventDefault(),md());else if(!$l&&(!xu.abierto||e.key!==`Enter`&&e.key!==` `)&&(xu.abierto&&!e.ctrlKey&&!e.metaKey&&/^[123zfrg]$/i.test(e.key)&&xu.cerrar(),e.key===`Enter`&&Q&&(e.target===document.body||e.target===J(`game`)||J(`pieces`).contains(e.target))&&(e.preventDefault(),Y(`accept`).click()),e.key.toLowerCase()===`z`&&(e.preventDefault(),e.shiftKey?Y(`redo`).click():td()),!e.metaKey&&!e.ctrlKey)){e.altKey||e.repeat||xu.abierto||(/^[rg]$/i.test(e.key)&&(e.preventDefault(),sd(e.shiftKey?-1:1)),e.key.toLowerCase()===`v`&&ad(!1,e.shiftKey?-1:1),e.key.toLowerCase()===`h`&&ad(!0));let t=X.mano[Number(e.key)-1];if(t){let e=Bu;Xu(t),e&&!e.arrastre&&!Q&&(Bu=e,Hu=!0)}e.key.toLowerCase()===`f`&&eu.map()}}});function vd(){Il&&($.resize(innerWidth,innerHeight),Hu=!!Bu)}addEventListener(`resize`,vd);function yd(){let e=uu.matches;$.compacta=e,document.documentElement.classList.toggle(`movil`,e),zu.setAttribute(`aria-label`,e?`Tablero. Tocá un + o arrastrá una ficha para probarla. Confirmá con Colocar. Mové el mapa con un dedo. Con dos podés acercar, alejar o girar.`:du);let t=J(`paisaje`);t.hidden=!e;let n=document.querySelector(`header`);e?(n.append(J(`map`)),t.append(J(`port`),J(`home`),J(`light`),J(`hide`))):(n.append(J(`light`)),J(`views`).append(J(`port`),J(`home`),J(`map`)),iu.append(J(`hide`)))}for(let[e,t]of Object.entries({port:`Barrio`,home:`Cordillera`,light:`Luz`,hide:`Ocultar`})){let n=Y(e);n.dataset.nombre=t,n.addEventListener(`click`,()=>{tu.open&&tu.close()})}uu.addEventListener(`change`,()=>{yd(),Il&&(Ju(),vd())}),yd();function bd(e,t,n){Ll=t,Il=!0,X=e,zl=n,X.actualizarReparto(),Hl=0,Z=X.mano[0]??`pueblo`,Bl=Number(lr(ur(`infinito`)))||0,$l=!1,Cu=void 0,Ou=void 0,xd=void 0,au.hidden=!1,vd(),Yu(),eu.map(),gu(),Rl=requestAnimationFrame(Td),J(`game`).focus({preventScroll:!0})}var xd,Sd=0,Cd=Y(`map`),wd=Cd.title;function Td(e){if(tu.open||nu.open||xu.abierto||su.open?eu.frenar():eu.avanzar(e),Wu(e),$.frame(e),ou.actualizar(X.board,X.nombres,!$l&&!tu.open&&!nu.open&&!xu.abierto&&!Q&&!su.open,$.marcas),Sd!==$.fueraDeVista&&(Sd=$.fueraDeVista,Cd.toggleAttribute(`data-fuera`,Sd>0),Cd.title=wd+(Sd?` · `+Sd+(Sd===1?` opción fuera de vista`:` opciones fuera de vista`):``),Cd.setAttribute(`aria-label`,Cd.title)),xd!==eu.currentView){xd=eu.currentView;for(let e of ru)Y(e).setAttribute(`aria-pressed`,String(e===xd));J(`intro`).hidden=X.moves!==0||!!Q||xd!==`map`}Rl=requestAnimationFrame(Td)}export{bd as mostrarJuego};