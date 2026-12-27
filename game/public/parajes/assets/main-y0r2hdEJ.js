import{$i as e,$n as t,$r as n,$t as r,Ai as i,Ar as a,At as o,Bi as s,Bn as c,Br as l,Bt as u,Ci as d,Cr as f,Ct as p,D as m,Di as h,Dr as g,Dt as _,E as v,Ei as y,Er as b,Et as x,Fi as S,Ft as C,Gi as w,Gn as T,Gr as E,Gt as D,Hr as O,Ht as k,Ii as A,It as j,Ji as M,Jr as ee,Jt as te,Ki as N,Kr as ne,Kt as re,L as P,Li as ie,Lt as ae,Mi as F,Mt as oe,Ni as se,Or as I,Ot as ce,P as le,Pi as ue,Pr as de,Qn as fe,Qr as pe,Qt as me,Rn as he,Rt as ge,Si as _e,Sr as ve,St as ye,Ti as be,Tr as xe,Tt as Se,Un as Ce,Ur as we,Ut as Te,Vi as Ee,Vn as De,Vr as Oe,Vt as L,Wi as R,Wn as ke,Wr as Ae,Wt as je,Xn as Me,Xr as z,Xt as Ne,Yi as B,Yr as V,Yt as Pe,Zi as Fe,Zn as Ie,Zr as Le,Zt as Re,_ as ze,_i as Be,_r as Ve,_t as He,a as Ue,ai as We,ar as Ge,bi as Ke,br as qe,bt as Je,c as Ye,ci as Xe,cn as Ze,cr as Qe,ct as $e,d as et,di as tt,dr as nt,dt as H,ea as U,ei as rt,en as it,f as at,fi as ot,fr as st,ft as ct,g as lt,gi as ut,gr as dt,gt as ft,h as pt,hi as mt,hr as W,ht,i as gt,ii as _t,it as vt,ji as yt,jr as bt,jt as xt,ki as St,kr as Ct,l as G,li as wt,m as Tt,mi as Et,mr as Dt,mt as Ot,n as kt,ni as At,nr as jt,o as Mt,oi as Nt,or as Pt,ot as Ft,pi as It,pr as Lt,pt as Rt,qr as zt,qt as Bt,r as Vt,ri as Ht,rn as Ut,rr as Wt,s as Gt,si as Kt,sn as qt,st as Jt,t as Yt,ti as Xt,tn as Zt,tr as Qt,ui as $t,ur as en,ut as tn,vi as nn,vr as rn,vt as an,wi as on,wr as sn,wt as cn,xi as ln,xr as un,xt as dn,yi as fn,yr as pn,yt as mn,zi as hn,zn as gn,zr as _n,zt as vn}from"./partida-DJdCXBhG.js";import{A as yn,B as bn,C as xn,D as Sn,E as Cn,F as wn,G as Tn,H as En,I as Dn,K as On,L as kn,M as An,N as jn,O as Mn,P as Nn,R as Pn,S as Fn,T as In,U as Ln,V as Rn,W as zn,_ as Bn,b as Vn,c as Hn,f as Un,g as Wn,h as Gn,i as Kn,j as qn,k as Jn,l as Yn,m as Xn,n as Zn,o as Qn,p as $n,q as er,r as tr,s as nr,t as rr,u as ir,w as ar,x as or,y as sr,z as cr}from"./costa-Ba12KJKq.js";import{a as lr,i as ur,n as dr,o as fr,r as pr,t as mr}from"./index-CN1d5Yjy.js";function hr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},q={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new L}},envmap:{envMap:{value:null},envMapRotation:{value:new L},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new L}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new L}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new L},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new L},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new L},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new L}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new L}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new L}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0},uvTransform:{value:new L}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}}},_r={basic:{uniforms:I([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:I([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:I([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:I([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:I([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new H(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:I([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:I([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:I([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:I([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:I([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:I([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new L},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new L}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:I([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:I([q.lights,q.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};_r.physical={uniforms:I([_r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new L},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new L},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new L},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new L},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new L},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new L},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new L},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new L},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new L},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new L},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new L},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new L},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new L}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var vr={r:0,b:0,g:0},yr=new k,br=new L;br.set(-1,0,0,0,1,0,0,0,1);function xr(e,n,r,i,a,o){let s=new H(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=e.backgroundBlurriness>0;t=n.get(t,r)}return t}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(n,r){let a=m(r);a&&a.isCubeTexture?(u===void 0&&(u=new Te(new Ft(1,1,1),new t({name:`BackgroundCubeMaterial`,uniforms:qe(_r.backgroundCube.uniforms),vertexShader:_r.backgroundCube.vertexShader,fragmentShader:_r.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yr.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(br),u.material.toneMapped=ct.getTransfer(a.colorSpace)!==Ie,(d!==a||f!==a.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new Te(new Zt(2,2),new t({name:`BackgroundMaterial`,uniforms:qe(_r.background.uniforms),vertexShader:_r.background.vertexShader,fragmentShader:_r.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,l.material.toneMapped=ct.getTransfer(a.colorSpace)!==Ie,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),l.layers.enableAll(),n.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(vr,b(e)),r.buffers.color.setClear(vr.r,vr.g,vr.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Sr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Cr(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function wr(e,t,n,r){let i;function o(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function c(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=n.precision===void 0?`highp`:n.precision,d=l(u);d!==u&&(a(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&a(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&f===!0&&a(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function Tr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new it,s=new L,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Er=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ht(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ft(5,5,5),a=new t({name:`CubemapFromEquirect`,uniforms:qe(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let o=new Te(i,a),s=n.minFilter;return n.minFilter===1008&&(n.minFilter=j),new Rt(1,10,this).update(e,o),n.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Dr=256,Or=3,kr=20,Ar=256,jr=16,Mr=3,Nr=new W,Pr=new H,Fr=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rt(1,10,null),this._boxMesh=new Te(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Nr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Pr));let h=new Rt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dr,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Dr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ir(e,!1,!1),n=Math.log2(e)-Or;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ir(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vr()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rr(),this._integrationMaterial=zr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/jr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Mr)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ar*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Br());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ir(e,t,n){return new Er(e,{minFilter:ae,generateMipmaps:t,type:xt,colorSpace:vn,depthBuffer:n})}function Lr(e,n,r){return new t({name:e,uniforms:n,vertexShader:K.cube_vert,fragmentShader:r,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Rr(){return Lr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ar}u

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
	`)}function zr(){return Lr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jr}},`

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
	`)}function Br(){return Lr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kr}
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
	`)}function Vr(){return Lr(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Hr(){return Lr(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ur(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Er(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Fr(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Fr(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Wr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Gr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Wt:jt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Kr(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function qr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:f(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Jr(e,t,n){let r=new WeakMap,i=new dt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new He(h,p,m,u);g.type=x,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Dt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Yr(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Xr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Zr(e,t,n,r,i,a){let o=new rn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,u=null,d=new $e;d.setAttribute(`position`,new Se([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new Se([0,2,0,0,2,0],2));let f=new c({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Te(d,f),m=new me(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new rn(t,n,{type:xt,depthBuffer:!1,stencilBuffer:!1}),l=new rn(t,n,{type:xt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new dn(t,n),a===!0&&(u.format=Je,u.type=Qe)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?l:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},ct.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Xr[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var Qr=new Qt,$r=new dn(1,1),ei=new Ot(1),ti=new He,ni=new ft,ri=new ht,ii=[],ai=[],oi=new Float32Array(16),si=new Float32Array(9),ci=new Float32Array(4);function li(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ii[i];if(a===void 0&&(a=new Float32Array(i),ii[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ui(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function di(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fi(e,t){let n=ai[t];n===void 0&&(n=new Int32Array(t),ai[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ui(n,t))return;e.uniform2fv(this.addr,t),di(n,t)}}function hi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ui(n,t))return;e.uniform3fv(this.addr,t),di(n,t)}}function gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ui(n,t))return;e.uniform4fv(this.addr,t),di(n,t)}}function _i(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ui(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),di(n,t)}else{if(ui(n,r))return;ci.set(r),e.uniformMatrix2fv(this.addr,!1,ci),di(n,r)}}function vi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ui(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),di(n,t)}else{if(ui(n,r))return;si.set(r),e.uniformMatrix3fv(this.addr,!1,si),di(n,r)}}function yi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ui(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),di(n,t)}else{if(ui(n,r))return;oi.set(r),e.uniformMatrix4fv(this.addr,!1,oi),di(n,r)}}function bi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ui(n,t))return;e.uniform2iv(this.addr,t),di(n,t)}}function Si(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ui(n,t))return;e.uniform3iv(this.addr,t),di(n,t)}}function Ci(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ui(n,t))return;e.uniform4iv(this.addr,t),di(n,t)}}function wi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ti(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ui(n,t))return;e.uniform2uiv(this.addr,t),di(n,t)}}function Ei(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ui(n,t))return;e.uniform3uiv(this.addr,t),di(n,t)}}function Di(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ui(n,t))return;e.uniform4uiv(this.addr,t),di(n,t)}}function Oi(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ki(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Oi($r):Qr,n.setTexture2D(t||a,i)}function Ai(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ni,i)}function ji(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Oi(ei):ri,n.setTextureCube(t||a,i)}function Mi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ti,i)}function Ni(e){switch(e){case 5126:return pi;case 35664:return mi;case 35665:return hi;case 35666:return gi;case 35674:return _i;case 35675:return vi;case 35676:return yi;case 5124:case 35670:return bi;case 35667:case 35671:return xi;case 35668:case 35672:return Si;case 35669:case 35673:return Ci;case 5125:return wi;case 36294:return Ti;case 36295:return Ei;case 36296:return Di;case 35678:case 36198:case 36298:case 36306:case 35682:return ki;case 35679:case 36299:case 36307:return Ai;case 35680:case 36300:case 36308:case 36293:return ji;case 36289:case 36303:case 36311:case 36292:return Mi}}function Pi(e,t){e.uniform1fv(this.addr,t)}function Fi(e,t){let n=li(t,this.size,2);e.uniform2fv(this.addr,n)}function Ii(e,t){let n=li(t,this.size,3);e.uniform3fv(this.addr,n)}function Li(e,t){let n=li(t,this.size,4);e.uniform4fv(this.addr,n)}function Ri(e,t){let n=li(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zi(e,t){let n=li(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Bi(e,t){let n=li(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Vi(e,t){e.uniform1iv(this.addr,t)}function Hi(e,t){e.uniform2iv(this.addr,t)}function Ui(e,t){e.uniform3iv(this.addr,t)}function Wi(e,t){e.uniform4iv(this.addr,t)}function Gi(e,t){e.uniform1uiv(this.addr,t)}function Ki(e,t){e.uniform2uiv(this.addr,t)}function qi(e,t){e.uniform3uiv(this.addr,t)}function Ji(e,t){e.uniform4uiv(this.addr,t)}function Yi(e,t,n){let r=this.cache,i=t.length,a=fi(n,i);ui(r,a)||(e.uniform1iv(this.addr,a),di(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Oi($r):Qr;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Xi(e,t,n){let r=this.cache,i=t.length,a=fi(n,i);ui(r,a)||(e.uniform1iv(this.addr,a),di(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ni,a[e])}function Zi(e,t,n){let r=this.cache,i=t.length,a=fi(n,i);ui(r,a)||(e.uniform1iv(this.addr,a),di(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Oi(ei):ri;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Qi(e,t,n){let r=this.cache,i=t.length,a=fi(n,i);ui(r,a)||(e.uniform1iv(this.addr,a),di(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ti,a[e])}function $i(e){switch(e){case 5126:return Pi;case 35664:return Fi;case 35665:return Ii;case 35666:return Li;case 35674:return Ri;case 35675:return zi;case 35676:return Bi;case 5124:case 35670:return Vi;case 35667:case 35671:return Hi;case 35668:case 35672:return Ui;case 35669:case 35673:return Wi;case 5125:return Gi;case 36294:return Ki;case 36295:return qi;case 36296:return Ji;case 35678:case 36198:case 36298:case 36306:case 35682:return Yi;case 35679:case 36299:case 36307:return Xi;case 35680:case 36300:case 36308:case 36293:return Zi;case 36289:case 36303:case 36311:case 36292:return Qi}}var ea=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ni(t.type)}},ta=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$i(t.type)}},na=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ra=/(\w+)(\])?(\[|\.)?/g;function ia(e,t){e.seq.push(t),e.map[t.id]=t}function aa(e,t,n){let r=e.name,i=r.length;for(ra.lastIndex=0;;){let a=ra.exec(r),o=ra.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ia(n,l===void 0?new ea(s,e,t):new ta(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new na(s),ia(n,e)),n=e}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);aa(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sa(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ca=37297,la=0;function ua(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var da=new L;function fa(e){ct._getMatrix(da,ct.workingColorSpace,e);let t=`mat3( ${da.elements.map(e=>e.toFixed(4))} )`;switch(ct.getTransfer(e)){case u:return[t,`LinearTransferOETF`];case Ie:return[t,`sRGBTransferOETF`];default:return a(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pa(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ua(e.getShaderSource(t),r)}return i}function ma(e,t){let n=fa(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ha={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ga(e,t){let n=ha[t];return n===void 0?(a(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var _a=new W;function va(){return ct.getLuminanceCoefficients(_a),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_a.x.toFixed(4)}, ${_a.y.toFixed(4)}, ${_a.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ya(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sa).join(`
`)}function ba(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xa(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Sa(e){return e!==``}function Ca(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wa(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ta=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(e){return e.replace(Ta,Da)}function Da(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ea(n)}var Oa=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ka(e){return e.replace(Oa,Aa)}function Aa(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ja(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ma={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Na(e){return Ma[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Pa={302:`ENVMAP_MODE_REFRACTION`};function Fa(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Pa[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ia={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function La(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ia[e.combine]||`ENVMAP_BLENDING_NONE`}function Ra(e,t,n,r){let i=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=Na(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=Fa(n),p=La(n),m=ya(n),h=ba(o),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Sa).join(`
`),_.length>0&&(_+=`
`),v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Sa).join(`
`),v.length>0&&(v+=`
`)):(_=[ja(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sa).join(`
`),v=[ja(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+p:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:ga(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,ma(`linearToOutputTexel`,n.outputColorSpace),va(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sa).join(`
`)),s=Ea(s),s=Ca(s,n),s=wa(s,n),c=Ea(c),c=Ca(c,n),c=wa(c,n),s=ka(s),c=ka(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=sa(i,i.VERTEX_SHADER,b),C=sa(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g)||``,r=i.getShaderInfoLog(S)||``,o=i.getShaderInfoLog(C)||``,s=n.trim(),c=r.trim(),l=o.trim(),u=!0,d=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=pa(i,S,`vertex`),n=pa(i,C,`fragment`);f(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||l===``)&&(d=!1):a(`WebGLProgram: Program Info Log:`,s);d&&(t.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:_},fragmentShader:{log:l,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new oa(i,g),E=xa(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,ca)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=la++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var za=0,Ba=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Va(e),t.set(e,n)),n}},Va=class{constructor(e){this.id=za++,this.code=e,this.usedTimes=0}};function Ha(e){return e===1030||e===37490||e===36285}function Ua(e,t,n,r,i,o){let s=new C,c=new Ba,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(i,s,u,d,h,g){let _=d.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?d.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&a(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let e=_r[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,te=h.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,I=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,L=!!i.specularIntensityMap,R=_e&&!!i.transmissionMap,ke=_e&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,z=!!i.alphaHash,Ne=!!i.extensions,B=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(B=e.toneMapping);let V=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Pe={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?V.length-1:null,envMapSize:P?V[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:oe,displacementMap:se,emissiveMap:I,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Ha(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:L,transmission:_e,transmissionMap:R,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:z,combine:i.combine,mapUv:N&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:F&&m(i.bumpMap.channel),normalMapUv:oe&&m(i.normalMap.channel),displacementMapUv:se&&m(i.displacementMap.channel),emissiveMapUv:I&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:ve&&m(i.anisotropyMap.channel),clearcoatMapUv:ye&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(i.sheenRoughnessMap.channel),specularMapUv:De&&m(i.specularMap.channel),specularColorMapUv:Oe&&m(i.specularColorMap.channel),specularIntensityMapUv:L&&m(i.specularIntensityMap.channel),transmissionMapUv:R&&m(i.transmissionMap.channel),thicknessMapUv:ke&&m(i.thicknessMap.channel),alphaMapUv:je&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(N||je),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:B,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&ct.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&ct.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=_r[t];n=Ge.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new Ra(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function w(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:w}}function Wa(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ga(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ka(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function qa(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ga),r.length>1&&r.sort(t||Ka),i.length>1&&i.sort(t||Ka)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ja(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new qa,e.set(t,[i])):n>=r.length?(i=new qa,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ya(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new H};break;case`SpotLight`:n={position:new W,direction:new W,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function Xa(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Za=0;function Qa(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function $a(e){let t=new Ya,n=Xa(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new k,o=new k;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Qa);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Za++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function eo(e){let t=new $a(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function to(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new eo(e),t.set(n,[a])):r>=i.length?(a=new eo(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var no=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ro=`uniform sampler2D shadow_pass;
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
}`,io=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],ao=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],oo=new k,so=new W,co=new W;function lo(e,n,r){let i=new _,o=new Dt,s=new Dt,c=new dt,l=new D,u=new re,d={},f=r.maxTextureSize,p={0:1,1:0,2:2},m=new t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:no,fragmentShader:ro}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute(`position`,new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(g,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,r){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(a(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=b!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],d=u.shadow;if(d===void 0){a(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;o.copy(d.mapSize);let h=d.getFrameExtents();o.multiply(h),s.copy(d.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(s.x=Math.floor(f/h.x),o.x=s.x*h.x,d.mapSize.x=s.x),o.y>f&&(s.y=Math.floor(f/h.y),o.y=s.y*h.y,d.mapSize.y=s.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){a(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rn(o.x,o.y,{format:he,type:xt,minFilter:j,magFilter:j,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new dn(o.x,o.y,x),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=mn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Pe,d.map.depthTexture.magFilter=Pe}else u.isPointLight?(d.map=new Er(o.x),d.map.depthTexture=new Ot(o.x,en)):(d.map=new rn(o.x,o.y),d.map.depthTexture=new dn(o.x,o.y,en)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=mn,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=j,d.map.depthTexture.magFilter=j):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Pe,d.map.depthTexture.magFilter=Pe);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==o.x||d.map.height!==o.y)&&d.map.setSize(o.x,o.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,r);let v=d.camera.layers.mask&4294967294?d.camera.layers:r.layers;for(let t=0;t<_;t++){let a=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),so.setFromMatrixPosition(u.matrixWorld),e.position.copy(so),co.copy(e.position),co.add(io[t]),e.up.copy(ao[t]),e.lookAt(co),e.updateMatrixWorld(),n.makeTranslation(-so.x,-so.y,-so.z),oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(oo,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),p.viewport(c)}i=d.getFrustum(t),w(n,r,a,u,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&S(d,r),d.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(l,u,d)};function S(t,r){let i=n.update(v);m.defines.VSM_SAMPLES!==t.blurSamples&&(m.defines.VSM_SAMPLES=t.blurSamples,h.defines.VSM_SAMPLES=t.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),t.mapPass===null?t.mapPass=new rn(o.x,o.y,{format:he,type:xt}):(t.mapPass.width!==t.map.width||t.mapPass.height!==t.map.height)&&t.mapPass.setSize(t.map.width,t.map.height),m.uniforms.shadow_pass.value=t.map.depthTexture,m.uniforms.resolution.value.set(t.map.width,t.map.height),m.uniforms.radius.value=t.radius,e.setRenderTarget(t.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,v,null),h.uniforms.shadow_pass.value=t.mapPass.texture,h.uniforms.resolution.value.set(t.map.width,t.map.height),h.uniforms.radius.value=t.radius,e.setRenderTarget(t.map),e.clear(),e.renderBufferDirect(r,null,i,h,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(t,r,a,o,s,c){if(t.visible===!1)return;if(t.layers.test(s)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&c===3)&&(!t.frustumCulled||t.intersectsFrustum(i))){t.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld);let i=n.update(t),s=t.material;if(Array.isArray(s)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=C(t,d,o,c);t.onBeforeShadow(e,t,r,a,i,n,u),e.renderBufferDirect(a,null,i,n,t,u),t.onAfterShadow(e,t,r,a,i,n,u)}}}else if(s.visible){let n=C(t,s,o,c);t.onBeforeShadow(e,t,r,a,i,n,null),e.renderBufferDirect(a,null,i,n,t,null),t.onAfterShadow(e,t,r,a,i,n,null)}}let l=t.children;for(let e=0,t=l.length;e<t;e++)w(l[e],r,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function uo(e,t){function n(){let t=!1,n=new dt,r=null,i=new dt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=T[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,E=new H(0,0,0),D=0,O=!1,k=null,A=null,j=null,M=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),N=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),N=ne>=1);let P=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),oe=new dt().fromArray(ae),se=new dt().fromArray(F);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return g!==t&&(e.useProgram(t),g=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(ue(e.BLEND),_=!1);else if(_===!1&&(le(e.BLEND),_=!0),t!==5){if(t!==v||u!==O){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:f(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:f(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:f(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:f(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,E.set(0,0,0),D=0,v=t,O=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(me[n],me[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),b=r,x=i,C=o,w=s),(c.equals(E)===!1||l!==D)&&(e.blendColor(c.r,c.g,c.b,l),E.copy(c),D=l),v=t,O=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){k!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),k=t)}function ye(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==A&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),A=t}function be(t){t!==j&&(N&&e.lineWidth(t),j=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(M!==n||ee!==r)&&(M=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+te-1),P!==t&&(e.activeTexture(t),P=t)}function we(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+te-1:P);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Te(){let t=ie[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){f(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){f(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){f(`WebGLState:`,e)}}function L(){try{e.texSubImage3D(...arguments)}catch(e){f(`WebGLState:`,e)}}function R(){try{e.compressedTexSubImage2D(...arguments)}catch(e){f(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){f(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){f(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){f(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){f(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){f(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function B(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function V(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Pe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ie={},p={},c={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,E=new H(0,0,0),D=0,O=!1,k=null,A=null,j=null,M=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Me,texImage3D:z,pixelStorei:B,getParameter:Ne,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Oe,texSubImage3D:L,compressedTexSubImage2D:R,compressedTexSubImage3D:ke,scissor:V,viewport:Pe,reset:Le}}function fo(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Dt,p=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):ve(`canvas`)}function x(e,t,n){let r=1,i=Le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),o=Math.floor(r*i.height);h===void 0&&(h=b(n,o));let s=t?b(n,o):h;return s.width=n,s.height=o,s.getContext(`2d`).drawImage(e,0,0,n,o),a(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+o+`).`),s}return`data`in e&&a(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,o,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];a(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;o&&(l=t.get(`EXT_texture_norm16`),l||a(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let d=r;if(r===e.RED&&(i===e.FLOAT&&(d=e.R32F),i===e.HALF_FLOAT&&(d=e.R16F),i===e.UNSIGNED_BYTE&&(d=e.R8),i===e.UNSIGNED_SHORT&&l&&(d=l.R16_EXT),i===e.SHORT&&l&&(d=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(d=e.R8UI),i===e.UNSIGNED_SHORT&&(d=e.R16UI),i===e.UNSIGNED_INT&&(d=e.R32UI),i===e.BYTE&&(d=e.R8I),i===e.SHORT&&(d=e.R16I),i===e.INT&&(d=e.R32I)),r===e.RG&&(i===e.FLOAT&&(d=e.RG32F),i===e.HALF_FLOAT&&(d=e.RG16F),i===e.UNSIGNED_BYTE&&(d=e.RG8),i===e.UNSIGNED_SHORT&&l&&(d=l.RG16_EXT),i===e.SHORT&&l&&(d=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(d=e.RG8UI),i===e.UNSIGNED_SHORT&&(d=e.RG16UI),i===e.UNSIGNED_INT&&(d=e.RG32UI),i===e.BYTE&&(d=e.RG8I),i===e.SHORT&&(d=e.RG16I),i===e.INT&&(d=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(d=e.RGB8UI),i===e.UNSIGNED_SHORT&&(d=e.RGB16UI),i===e.UNSIGNED_INT&&(d=e.RGB32UI),i===e.BYTE&&(d=e.RGB8I),i===e.SHORT&&(d=e.RGB16I),i===e.INT&&(d=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(d=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(d=e.RGBA16UI),i===e.UNSIGNED_INT&&(d=e.RGBA32UI),i===e.BYTE&&(d=e.RGBA8I),i===e.SHORT&&(d=e.RGBA16I),i===e.INT&&(d=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&l&&(d=l.RGB16_EXT),i===e.SHORT&&l&&(d=l.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(d=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(d=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?u:ct.getTransfer(s);i===e.FLOAT&&(d=e.RGBA32F),i===e.HALF_FLOAT&&(d=e.RGBA16F),i===e.UNSIGNED_BYTE&&(d=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&l&&(d=l.RGBA16_EXT),i===e.SHORT&&l&&(d=l.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(d=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(d=e.RGB5_A1)}return(d===e.R16F||d===e.R32F||d===e.RG16F||d===e.RG32F||d===e.RGBA16F||d===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),d}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,a(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),v.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function A(e){ee(e.target)}function M(e){N(e.target)}function ee(e){e.removeEventListener(`dispose`,A),k(e),re(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function N(e){e.removeEventListener(`dispose`,M),k(e),ie(e)}function ne(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):ee(t))}_.clear(),m.clear()}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],s.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function oe(){F=0}function se(){return F}function I(e){F=e}function ce(){let e=F;return e>=i.maxTextures&&a(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let o=r.get(t);if(t.isVideoTexture&&Fe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&o.__version!==t.version){let e=t.image;if(e===null)a(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)a(`WebGLRenderer: Texture marked for update but image is incomplete`);else{we(o,t,i);return}}else t.isExternalTexture&&(o.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,o.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?we(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function fe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?we(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Te(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[ke]:e.REPEAT,[tn]:e.CLAMP_TO_EDGE,[te]:e.MIRRORED_REPEAT},he={[Pe]:e.NEAREST,[Re]:e.NEAREST_MIPMAP_NEAREST,[Ne]:e.NEAREST_MIPMAP_LINEAR,[j]:e.LINEAR,[ge]:e.LINEAR_MIPMAP_NEAREST,[ae]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ye(n,o){if(o.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(o.magFilter===1006||o.magFilter===1007||o.magFilter===1005||o.magFilter===1008||o.minFilter===1006||o.minFilter===1007||o.minFilter===1005||o.minFilter===1008)&&a(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[o.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[o.minFilter]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,i.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=Se(n.start,r.width,4),c=Se(t.start,r.width,4);n.start<=i+1&&a===c&&Se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function we(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=be(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=ct.getPrimaries(ct.workingColorSpace),r=s.colorSpace===``?null:ct.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=x(s.image,!1,i.maxTextureSize);t=Ie(s,t);let r=o.convert(s.format,s.colorSpace),p=o.convert(s.type),h=T(s.internalFormat,r,p,s.normalized,s.colorSpace,s.isVideoTexture);ye(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,w=D(s,t);if(s.isDepthTexture)h=E(s.format===Je,s.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,null));else if(s.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data);s.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&Ce(s,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let i=0,o=_.length;i<o;i++)if(g=_[i],s.format!==1023){if(r!==null){if(v){if(b){if(s.layerUpdates.size>0){let t=xe(g.width,g.height,s.format,s.type);for(let a of s.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else a(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,p,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],s.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data):r===null?a(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(s.layerUpdates.size>0){let i=xe(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,p,t.data)}else if(s.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,p,t.data);else if(s.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Le(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,h,r,p,g);s.generateMipmaps=!1}else if(v){if(y){let r=Le(t);n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,p,t);S(s)&&s.mipmapsAutoUpdate===!0&&C(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function Te(t,s,c){if(s.image.length!==6)return;let l=be(t,s),u=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=ct.getPrimaries(ct.workingColorSpace),r=s.colorSpace===``?null:ct.getPrimaries(s.colorSpace),f=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(s.image[e],!0,i.maxCubemapSize):h[e]=m?s.image[e].image:s.image[e],h[e]=Ie(s,h[e]);let g=h[0],_=o.convert(s.format,s.colorSpace),v=o.convert(s.type),y=T(s.internalFormat,_,v,s.normalized,s.colorSpace),b=s.isVideoTexture!==!0,w=d.__version===void 0||l===!0,O=u.dataReady,k=D(s,g);ye(e.TEXTURE_CUBE_MAP,s);let A;if(s.isDepthTexture){if(y=E(s.format===Je,s.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];s.format===1023?b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?a(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=s.mipmaps,b&&w){A.length>0&&k++;let t=Le(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(s)&&s.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function Ee(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=T(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),V(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,B(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function De(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;V(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,B(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=T(a.internalFormat,s,l,a.normalized,a.colorSpace);V(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,B(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Oe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):ue(i.depthTexture,0);let u=s.__webglTexture,d=B(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)V(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)V(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function L(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Oe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Oe(i.__webglFramebuffer[0],t,0):Oe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),De(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),De(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function R(t,n,i){let a=r.get(t);n!==void 0&&Ee(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&L(t)}function Ae(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,M),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&V(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=T(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=B(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),De(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ye(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ee(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ee(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ye(c,o),Ee(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),S(o)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ye(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ee(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ee(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&L(t)}function je(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}}let Me=[];function z(t){if(t.samples>0){if(V(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Me.length=0,Me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function B(e){return Math.min(i.maxSamples,e.samples)}function V(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Fe(e){let t=s.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function Ie(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ct.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&a(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):f(`WebGLTextures: Unsupported texture color space:`,n)),t}function Le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=ce,this.resetTextureUnits=oe,this.getTextureUnits=se,this.setTextureUnits=I,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=R,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=V,this.dispose=ne}function po(e,t){function n(n,r=``){let i,a=ct.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var mo=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ho=`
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

}`,go=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,r=new t({vertexShader:mo,fragmentShader:ho,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Te(new Zt(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_o=class extends p{constructor(e,t){super();let n=this,i=null,o=1,s=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new go,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new Dt,T=null,E=null,D=new r;D.viewport=new dt;let O=new r;O.viewport=new dt;let k=[D,O],A=new vt,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new pn,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new pn,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new pn,S[e]=t),t.getHandSpace()};function ee(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){i.removeEventListener(`select`,ee),i.removeEventListener(`selectstart`,ee),i.removeEventListener(`selectend`,ee),i.removeEventListener(`squeeze`,ee),i.removeEventListener(`squeezestart`,ee),i.removeEventListener(`squeezeend`,ee),i.removeEventListener(`end`,te),i.removeEventListener(`inputsourceschange`,N);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}j=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),m=null,p=null,f=null,i=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&a(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&a(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(r){if(i=r,i!==null){if(b=e.getRenderTarget(),i.addEventListener(`select`,ee),i.addEventListener(`selectstart`,ee),i.addEventListener(`selectend`,ee),i.addEventListener(`squeeze`,ee),i.addEventListener(`squeezestart`,ee),i.addEventListener(`squeezeend`,ee),i.addEventListener(`end`,te),i.addEventListener(`inputsourceschange`,N),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,a=null;y.depth&&(a=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?Je:mn,r=y.stencil?Qe:en);let s={colorFormat:t.RGBA8,depthFormat:a,scaleFactor:o};f=this.getBinding(),p=f.createProjectionLayer(s),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new rn(p.textureWidth,p.textureHeight,{format:qt,type:Pt,depthTexture:new dn(p.textureWidth,p.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new rn(m.framebufferWidth,m.framebufferHeight,{format:qt,type:Pt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await i.requestReferenceSpace(c),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(j!==A.near||M!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let r=e.parent,a=A.cameras;ne(A,r);for(let e=0;e<a.length;e++)ne(a[e],r);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),re(e,A,r)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let P=null;function ie(t,a){if(d=a.getViewerPose(u||s),h=a,d!==null){let t=d.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let a=!1;t.length!==A.cameras.length&&(A.cameras.length=0,a=!0);for(let n=0;n<t.length;n++){let i=t[n],o=null;if(m!==null)o=m.getViewport(i);else{let t=f.getViewSubImage(p,i);o=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let s=k[n];s===void 0&&(s=new r,s.layers.enable(n),s.viewport=new dt,k[n]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),n===0&&(A.matrix.copy(s.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),a===!0&&A.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&g){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&g){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new cn,v[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,a,u||s)}P&&P(t,a),a.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:a}),h=null}let ae=new hr;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},vo=new k,yo=new L;yo.set(-1,0,0,0,1,0,0,0,1);function bo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,b(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(vo.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(yo),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function xo(e,t,n,r){let i={},o={};function s(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function c(e,n){let a=i[e.id];a===void 0&&(h(e),a=l(e),i[e.id]=a,e.addEventListener(`dispose`,_));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;o[e.id]!==c&&(u(e),o[e.id]=c)}function l(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,a);else d(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=g(i,!0);f(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)m(i[n],e,n)===!0&&(t=!0);return t}return m(i,r,a)}function m(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function h(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=g(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function g(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?a(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):a(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function _(t){let n=t.target;n.removeEventListener(`dispose`,_),e.deleteBuffer(i[n.id]),delete i[n.id],delete o[n.id]}function v(){for(let t in i)e.deleteBuffer(i[t]);i={},o={}}return{bind:s,update:c,dispose:v}}var So=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Co=null;function wo(){return Co===null&&(Co=new an(So,16,16,he,xt),Co.name=`DFG_LUT`,Co.minFilter=j,Co.magFilter=j,Co.wrapS=tn,Co.wrapT=tn,Co.generateMipmaps=!1,Co.needsUpdate=!0),Co}var To=class{constructor(e={}){let{canvas:t=un(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Pt}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=o;let v=m,y=new Set([Ze,gn,Ce]),b=new Set([Pt,en,Lt,Qe,nt,st]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,T=null,E=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,ee=null,te=null,N=null;this._outputColorSpace=Me;let ne=0,re=0,P=null,ie=-1,F=null,oe=new dt,se=new dt,I=null,le=new H(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new dt(0,0,de,fe),_e=new dt(0,0,de,fe),ve=!1,ye=new _,be=new ce,xe=!1,Se=!1,we=new k,Te=new W,Ee=new dt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function L(){return P===null?pe:1}let R=n;function ke(e,n){return t.getContext(e,n)}let Ae,je,z,Ne,B,V,Pe,Fe,Ie,Le,Re,ze,Be,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,$e;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,U,!1),t.addEventListener(`webglcontextrestored`,rt,!1),t.addEventListener(`webglcontextcreationerror`,it,!1),R===null){let t=`webgl2`;if(R=ke(t,e),R===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}et()}catch(e){throw t.removeEventListener(`webglcontextlost`,U,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),f(`WebGLRenderer: `+e.message),e}function et(){Ae=new Wr(R),Ae.init(),Ye=new po(R,Ae),je=new wr(R,Ae,e,Ye),z=new uo(R,Ae),je.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),ee=R.createFramebuffer(),te=R.createFramebuffer(),N=R.createFramebuffer(),Ne=new qr(R),B=new Wa,V=new fo(R,Ae,z,B,je,Ye,Ne),Pe=new Ur(A),Fe=new gr(R),Xe=new Sr(R,Fe),Ie=new Gr(R,Fe,Ne,Xe),Le=new Yr(R,Ie,Fe,Xe,Ne),Ke=new Jr(R,je,V),Ue=new Tr(B),Re=new Ua(A,Pe,Ae,je,Xe,Ue),ze=new bo(A,B),Be=new Ja,He=new to(Ae),Ge=new xr(A,Pe,z,Le,h,c),We=new lo(A,Le,je),$e=new xo(R,Ne,je,z),qe=new Cr(R,Ae,Ne),Je=new Kr(R,Ae,Ne),Ne.programs=Re.programs,A.capabilities=je,A.extensions=Ae,A.properties=B,A.renderLists=Be,A.shadowMap=We,A.state=z,A.info=Ne}v!==1009&&(O=new Zr(v,t.width,t.height,s,r,i));let tt=new _o(A,R);this.xr=tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){tt.isPresenting?a(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)f(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){a(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),z.viewport(oe.copy(ge).multiplyScalar(L()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),z.scissor(se.copy(_e).multiplyScalar(L()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){z.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=y.has(t)}if(e){let e=P.texture.type,t=b.has(e),n=Ge.getClearColor(),r=Ge.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,R.clearBufferuiv(R.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,R.clearBufferiv(R.COLOR,0,S))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,U,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),Ge.dispose(),Be.dispose(),He.dispose(),V.dispose(),B.dispose(),Pe.dispose(),Le.dispose(),Ie.dispose(),Xe.dispose(),$e.dispose(),Re.dispose(),tt.dispose(),tt.removeEventListener(`sessionstart`,mt),tt.removeEventListener(`sessionend`,ht),gt.stop()};function U(e){e.preventDefault(),g(`WebGLRenderer: Context Lost.`),j=!0}function rt(){g(`WebGLRenderer: Context Restored.`),j=!1;let e=Ne.autoReset,t=We.enabled,n=We.autoUpdate,r=We.needsUpdate,i=We.type;et(),Ne.autoReset=e,We.enabled=t,We.autoUpdate=n,We.needsUpdate=r,We.type=i}function it(e){f(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),ot(t)}function ot(e){lt(e),B.remove(e)}function lt(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Re.releaseProgram(e)}),e.isShaderMaterial&&Re.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Xe.setup(i,r,s,n,c);let h,g=qe;if(c!==null&&(h=Fe.get(c),g=Je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*L()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*L()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),xe===!0&&Ue.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),T=He.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),M!==null&&M.updateLights(T.state.lightsArray),Se=this.localClippingEnabled,xe=Ue.init(this.clippingPlanes,Se),xe===!0&&Ue.setGlobalState(this.clippingPlanes,t),M!==null&&We.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),T=D.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new hr;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,tt.setAnimationLoop(e),e===null?gt.stop():gt.start()},tt.addEventListener(`sessionstart`,mt),tt.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){f(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=tt.enabled===!0&&tt.isPresenting===!0,r=O!==null&&(P===null||n)&&O.begin(A,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(t),t=tt.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,P),T=He.get(e,D.length),T.init(t),T.state.textureUnits=V.getTextureUnits(),D.push(T),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(we,Ve,t.reversedDepth),Se=this.localClippingEnabled,xe=Ue.init(this.clippingPlanes,Se),w=Be.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,A.sortObjects)}_t(e,t,0,A.sortObjects),w.finish(),M!==null&&M.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(me,he),Oe=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Oe&&Ge.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Ue.beginShadows();let i=T.state.shadowsArray;if(We.render(i,e,t),xe===!0&&Ue.endShadows(),(r&&O.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}Oe&&Ge.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(w,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Oe&&Ge.render(e),vt(w,e,t)}P!==null&&re===0&&(V.updateMultisampleRenderTarget(P),V.updateRenderTargetMipmap(P)),r&&O.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),Xe.resetDefaultState(),ie=-1,F=null,D.pop(),D.length>0?(T=D[D.length-1],V.setTextureUnits(T.state.textureUnits),xe===!0&&Ue.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,M!==null&&M.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=Le.update(e),a=e.material;a.visible&&w.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Le.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&w.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),xe===!0&&Ue.setGlobalState(A.clippingPlanes,n),r&&z.viewport(oe.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new rn(1,1,{generateMipmaps:!0,type:e?xt:Pt,minFilter:ae,samples:Math.max(4,je.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(le),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),Oe&&Ge.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),xe===!0&&Ue.setGlobalState(A.clippingPlanes,r),bt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(le,ue),d!==void 0&&(r.viewport=d),A.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function G(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=De);let r=B.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Re.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Re.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Pe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=Re.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=Re.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ue.uniform),Dt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=G(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=oa.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=De),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?A.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ct.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Pe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=T.state.lights;if(xe===!0&&(Se===!0||e!==F)){let t=e===F&&r.id===ie;Ue.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ue.numPlanes||v.numIntersection!==Ue.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===G(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let w=!1,E=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(z.useProgram(S.program)&&(w=!0,E=!0,D=!0),r.id!==ie&&(ie=r.id,E=!0),w||F!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,Te.setFromMatrixPosition(e.matrixWorld)),je.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,V),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,V),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Ke.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=wo()),E){if(O.setValue(R,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&kt(k,D),a&&r.fog===!0&&ze.refreshFogUniforms(k,a),ze.refreshMaterialUniforms(k,r,pe,fe,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}oa.upload(R,Et(v),k,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(oa.upload(R,Et(v),k,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];$e.update(n,S),$e.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),I=e.scissorTest,z.viewport(oe),z.scissor(se),z.setScissorTest(I),ie=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),I=e.scissorTest}else oe.copy(ge).multiplyScalar(pe).floor(),se.copy(_e).multiplyScalar(pe).floor(),I=ve;if(n!==0&&(r=ee),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(oe),z.scissor(se),z.setScissorTest(I),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function jt(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=je.textureFormatReadable(e.format),t.__typeReadable=je.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){f(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){f(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){f(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Ye.convert(c),Ye.convert(l),a)}finally{let e=P===null?null:B.get(P).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Ye.convert(l),Ye.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=P===null?null:B.get(P).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ct(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ye.convert(t.format),_=Ye.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,te),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,N);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ne=0,re=0,P=null,z.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Eo(e,t){let n=[],r=new Set;for(let[i,a]of t){let t=e.cells.get(i);if(!a.trim()||r.has(i)||t?.def.kind!==`lago`)continue;let o=Be(e,t.cell);if(o.length<6)continue;let s=new Set(o.map(G)),c=Pn({q:0,r:0},cr);for(let e of o)r.add(G(e)),c.add(Pn(e));c.x/=o.length,c.z/=o.length;let l=-1/0,u=c;for(let e of o){let t=Pn(e,cr),n=pt(e).filter(e=>s.has(G(e))).length-t.distanceTo(c)/5;n>l&&(l=n,u=t)}u.add(c.sub(u).clampLength(0,.95)),n.push({nombre:a,centro:u,agua:s})}return n.sort((e,t)=>t.agua.size-e.agua.size)}function Do({centro:e,agua:t},n){let r=Math.cos(n),i=-Math.sin(n);for(let n=1;n<=15;n+=.4)if(!t.has(G(Ue(e.x+n*r,e.z+n*i)))||!t.has(G(Ue(e.x-n*r,e.z-n*i))))return 2*n;return 30}function Oo(e,t){return{ancho:Do(e,t),alto:Do(e,t+Math.PI/2)}}var ko=[];function Ao(e,t,n,r,i=ko,a=[],o=Oo(t,e.yaw)){if(e.currentView===`port`||e.currentView===`home`||!n||!r)return;let{x:s,y:c,visible:l}=e.project(t.centro),{left:u,right:d,top:f,bottom:p}=e.area;if(!l||s<u||s>d||c<f||c>p)return;let m=-t.centro.clone().applyMatrix4(e.cam.matrixWorldInverse).z,h=e.focal/m,g=Math.min(1.08,.69+h/65,o.ancho*h/n,o.alto*h*Math.sin(e.tilt)/r),_=kn(Math.min((g-.59)*6,(e.tilt-.6)*6,(e.distance-8)/4),0,1);if(!_)return;let v=n*g/2+7,y=r*g/2+5;if(!(s-v<u||s+v>d||c-y<f||c+y>p)&&!a.some(e=>Math.abs(e.x-s)<v+e.rx&&Math.abs(e.y-c)<y+e.ry)&&!i.some(e=>Math.abs(e.x-s)<v+e.radio&&Math.abs(e.y-c)<y+e.radio))return{x:s,y:c,rx:v,ry:y,escala:g,opacidad:_}}function jo(e,t){let n=e.ownerDocument,r=n.createElement(`div`);r.className=`rotulosLago`,r.hidden=!0,e.prepend(r);let i=new k,a=new k,o,s,c,l=t.area,u=NaN,d=!0,f=[];n.fonts?.ready.then(()=>{d=!0});function p(p,m,h,g=ko){if(!m.size&&s&&(s=o=void 0,f=[],r.replaceChildren()),!h||!m.size||e.hidden){r.hidden||=!0;return}let _=o!==p||s!==m;if(!_&&!d&&!r.hidden&&c===g&&l===t.area&&i.equals(t.cam.matrixWorld)&&a.equals(t.cam.projectionMatrix))return;if(i.copy(t.cam.matrixWorld),a.copy(t.cam.projectionMatrix),l=t.area,c=g,r.hidden&&=!1,_){o=p,s=m;let e=Eo(p,m),t=e.length!==f.length||e.some((e,t)=>e.nombre!==f[t].lago.nombre);f=e.map((e,r)=>{if(!t)return{...f[r],lago:e};let i=n.createElement(`span`);return i.textContent=e.nombre,{lago:e,el:i,ancho:0,alto:0,agua:{ancho:0,alto:0}}}),t&&(r.replaceChildren(...f.map(e=>e.el)),d=!0)}if(d){for(let e of f)e.ancho=e.el.offsetWidth,e.alto=e.el.offsetHeight;d=!1}let v=[];for(let e of f){(_||u!==t.yaw)&&(e.agua=Oo(e.lago,t.yaw));let n=Ao(t,e.lago,e.ancho,e.alto,g,v,e.agua);e.el.style.opacity=String(n?.opacidad??0),n&&(v.push(n),e.el.style.transform=`translate3d(${n.x}px,${n.y}px,0) translate(-50%,-50%) scale(${n.escala})`)}u=t.yaw}return{actualizar:p}}function Mo(e,t){if(e.fin||t.completo&&!t.pedido)return null;let n=t.posibles.length>0,r=t.pedido&&e.board.cells.size-t.pedido.desde+1>=6;if(!n&&(e.restantes===1||r))return null;for(let r of e.abiertos){let a=pt(r).map(t=>e.board.get(t)),o=a.map(e=>Tt(e?.def));for(let s=0;s<6;s++){let c=a[s],l=a[(s+1)%6];if(!c||!l)continue;let u=t.trio.findIndex(e=>e===o[s]);if(u<0)continue;let d=t.trio[(u+1)%3],f=t.trio[(u+2)%3],p=o[(s+1)%6],m=p===d?f:p===f?d:void 0;if(!m)continue;let h={pieza:m,celda:r,vecinas:[c.cell,l.cell]};if(n){if(!t.posibles.includes(m))continue;let n=e.patron(m),i=se(n);for(let a=0;a<i;a++){let o=i===1?void 0:(F(n)+a)%i,c=e.calcular(r,m,o);if(c&&!e.bloqueada(c)&&(t.pedido?c.pedidos.some(e=>e.ruta===t.r):c.estrenos.includes(t.indice)&&c.vertices&1<<s))return{...h,completa:!0,rumbo:o}}}else if((m!==`soto`||e.admitePlaza(r))&&(m!==`faro`||o.includes(`lago`))&&!(m===`linde`&&[...Vt(e.board,r).values()].includes(-1))){if(!e.actualizada)return{...h,completa:!1};for(let n of ze(m,e.estricto,e.reparto>=3))for(let r=0;r<se(n);r++){let{caminos:c,cortes:l}=i(m,n,S(n)?r:-1,a,e.estricto,e.board);if(!l&&(t.pedido||be(m,o,e.logros,{vecinos:a,caminos:c,cortes:l},e.cuencas).vertices&1<<s))return{...h,completa:!1}}}}}return null}function No(e,t){return e.actualizada&&!t.pedido&&(t.indice===1||t.indice===2)}function Po(e,t){return(e===`pueblo`||e===`termas`?`Faltan `:`Falta `)+d[e]+(t&&e===`pueblo`?` con calle`:``)}function Fo(e,t){let n=new Set(e.abiertos.map(G)),r=No(e,t);for(let i of e.board.cells.values()){let e=Tt(i.def),a=t.trio.findIndex(t=>t===e);if(a<0)continue;let o=pt(i.cell).map(e=>n.has(G(e)));if(o.some((t,n)=>t&&o[(n+1)%6]&&(!r||e!==`pueblo`||hn(i,n)===`camino`||hn(i,(n+1)%6)===`camino`)))return a}return-1}function Io(e,t){return!t||t.impedida?!1:e.pedido?t.pedidos.some(t=>t.ruta===e.r):t.estrenos.includes(e.indice)}function Lo(e,t,n,r){if(t.completo&&!t.pedido)return{presentes:[!0,!0,!0],estado:`hecho`};if(Io(t,r))return{presentes:[!0,!0,!0],estado:`previa`};if(n){let e=n.pieza,r=t.trio,i=r.lastIndexOf(e);return{presentes:r.map((e,t)=>t!==i),falta:e,estado:n.completa?`ahora`:`espera`}}let i=Fo(e,t);return{presentes:t.trio.map((e,t)=>t===i),estado:`armar`}}var Ro=new WeakMap;function zo(e){return!e.reto||e.fin?!1:(Ro.has(e.board)||Ro.set(e.board,{cierre:rt(e,[e.reto],!0)}),!!Ro.get(e.board)?.cierre)}function Bo(e){if(!e.reto||e.fin)return;zo(e);let t=Ro.get(e.board);return t.cierre?t.cierre:(e.reto.meta>1&&!(`avance`in t)&&(t.avance=rt(e,[e.reto])),t.avance)}function Vo(e,t){let n=e.board.cells.size;return Math.min(e.restantes,Xt(t,n))}var Ho=e=>e===1?`Último turno`:e+` turnos`,Uo=(e,t)=>t.pedido?Math.min(e.restantes,6-e.board.cells.size+t.pedido.desde):0;function Wo(e,t,{falta:n,estado:r,presentes:i}){if(t.espera)return`Seguí ampliando `+t.nombre+` para conseguir `+d[t.espera.pieza]+`.`;if(r===`previa`)return`Listo para colocar`;if(n)return r===`espera`&&e.mano.includes(n)?`Otra variante de `+d[n]:Po(n,No(e,t));let a=t.trio.filter((e,t)=>!i[t]).map(e=>d[e]);return a.length===2?a[0]===a[1]?`Faltan 2 fichas de `+a[0]:`Faltan `+a.join(` y `):a.join(` · `)}function Go(e,t){let n=e.reto;if(n&&Kt(n.tipo))return t.r===0&&!t.posibles.length?n:void 0;if(!(e.reparto!==4||!n||t.r!==1||t.completo||t.pedido||t.posibles.length||!t.trio.some(e=>e===`soto`)||e.mano.includes(`soto`))&&[`bosque`,`monte`,`lago`,`desembocadura`,`agua`,`fusion`].includes(n.tipo))return n}function Ko(e){let t=e.partida,n=[];if(t.fin)return n;for(let r of e.metas){if(r.completo&&!r.pedido)continue;if(r.inicioPueblo){let{valor:e,meta:t,texto:i}=r.inicioPueblo;n.push({id:r.r,nombre:r.titulo,detalle:i,fichas:[`pueblo`],ruta:r.nombre+` · Casas `+e+`/`+t,listo:!1,puede:!1});continue}let i=Mo(t,r),a=Lo(t,r,i,e.previa),{estado:o}=a,s=t.crecimiento&&_t(t.crecimiento,r.r,t.cuencas),c=s?d[s.pieza]+` `+(s.valor>=s.meta?`en espera`:s.valor+`/`+s.meta):r.progreso+`/3`;n.push({id:r.r,nombre:r.titulo,detalle:Wo(t,r,a),fichas:r.trio,calles:No(t,r),ruta:r.pedido?`Pedido · `+Ho(Uo(t,r)):t.clasico?`Trío`:r.nombre+` · `+c,listo:o===`previa`,puede:o===`ahora`,pista:!e.editando&&o===`ahora`&&i?i:void 0})}let r=t.reto;if(r){let i=!!e.previa?.reto,a=!i&&zo(t),o=!i&&!e.editando?Bo(t):void 0;n.push({id:3,nombre:r.titulo,ruta:`Reto · `+Ho(Vo(t,r)),fichas:r.fichas,detalle:i?`Listo para colocar`:(r.meta>1?r.cantidad+`/`+r.meta+` · `:``)+r.texto,listo:i,puede:a,pista:o?{pieza:o.pieza,celda:o.celda,giroDeReto:o.giro,completa:!0,vecinas:[]}:void 0})}let i=e.metas.some(e=>Go(t,e)),a=e=>(e.listo?0:e.puede?2:4)+Number(!i||e.id!==3);return n.sort((e,t)=>a(e)-a(t))}function qo(e,t,n=!1,r=!1){return`<span class="maqueta" aria-hidden="true">`+t.map(t=>e(t,n&&t===`pueblo`,r)).join(``)+`</span>`}var Jo=`<span class="tilde">`+U(`check`)+`</span>`;function Yo(e,t){if(!(!e.recorridosActivos||e.board.cells.size<$t[t].desde||e.distancias[t].completo))for(let n of e.mano){if(t===`rio`?![`bosque`,`turbal`,`lago`].includes(n):![`pueblo`,`pradera`,`monte`].includes(n))continue;let r=se(e.patron(n));for(let i of e.abiertos)for(let a=0;a<r;a++){let o=r===1?void 0:a,s=e.calcular(i,n,o)?.distancias.find(e=>e.tipo===t);if(s)return{celda:i,pieza:n,rumbo:o,completa:!0,vecinas:s.celdas.filter(e=>e.q!==i.q||e.r!==i.r)}}}}function Xo(e,t){let n=e.partida;if(!n.recorridosActivos||e.editando)return``;let r=wt.flatMap((r,i)=>{let a=$t[r];if(n.board.cells.size<a.desde||n.distancias[r].completo)return[];let o=n.distancias[r],s=Ke.length+mt.length+i,c=e.previa?.distancias.some(e=>e.tipo===r),l=!c&&Yo(n,r);l&&t.set(s,l);let u=c?`Listo para colocar`:l?`Podés completarlo`:o.cantidad===5?`Falta el otro caserío`:(r===`rio`?`Desde el lago`:`Desde el caserío`)+` · `+o.cantidad+`/5`,d=c?Jo:l?`<button class="atajo" data-tramo="`+s+`" aria-label="Probar el cierre de `+a.titulo+`">Probar</button>`:o.celdas.length?`<button class="atajo avance" data-zona="`+s+`" aria-label="Ubicar el tramo de `+a.titulo+`">`+U(`fit`)+` Ver</button>`:``;return[`<section class="recorridoLargo ${r}">
      <div>${qo(e.imagen,a.fichas,r===`camino`,r===`rio`)}
        <span class="textoMeta"><small>+${a.puntos} pts</small><b>${a.titulo}</b></span>${d}</div>
      <span>${a.texto}</span>
      <details data-ejemplo="${i}"><summary>Ver ejemplo</summary>
        <canvas aria-label="${a.texto}" role="img"></canvas><small>${a.lugar}</small></details>
      <div class="avanceTramos"><progress aria-label="${a.titulo}" max="5" value="${c?5:o.cantidad}"></progress>
        <small>${u}</small></div></section>`]});return r.length?`<div class="tituloZonas">Recorridos · Sin límite de turnos</div>`+r.join(``):``}function Zo(e,t,n,r){let i=t.partida,a=i.objetivosGanados,o=e=>`<div class="sinMetas">`+qo(t.imagen,[`bosque`,`monte`,`lago`])+`<b>`+e+`</b></div>`;if(e.innerHTML=i.fin?``:`<div class="estadoObjetivos" role="group" aria-label="Estado de los objetivos"><button aria-pressed="`+!n+`">Por hacer</button><button aria-pressed="`+n+`">Cumplidos (`+a.length+`)</button></div>`,e.querySelectorAll(`.estadoObjetivos button`).forEach((e,t)=>{e.onclick=()=>{!!t!==n&&r.cambiar(!!t)}}),n){if(!a.length)return e.insertAdjacentHTML(`beforeend`,o(`Todavía no completaste objetivos.`));let n=document.createElement(`button`);n.className=`anteriores`,n.textContent=`Ver anteriores`,e.append(n);let r=0;function i(){let e=a.slice(r,r+12);n.insertAdjacentHTML(`beforebegin`,e.map(e=>`<div class="cumplido">`+qo(t.imagen,e.fichas)+`<span class="textoMeta"><small>`+e.grupo+` · Turno `+e.turno+`</small><b>`+e.titulo+`</b></span>`+Jo+`</div>`).join(``)),r+=e.length,r===a.length&&n.remove()}n.onclick=i,i();return}let s=Ko(t),c=[`Extendé el bosque`,`Sumá cerros`,`Conectá casas`,`Extendé el lago`,`Casas en dos orillas`],l=(i.trazado?Ke:ln).flatMap((e,n)=>{let r=i.regiones[n];return!r.inicio||r.cantidad>=e.meta||i.clasico||t.editando?[]:[`<button class="verZona" data-zona="`+n+`" aria-label="Ubicar `+e.titulo+` `+r.cantidad+` de `+e.meta+`. `+e.texto+`">`+qo(t.imagen,[e.tipo])+`<b>`+c[n]+`</b><span>`+r.cantidad+`/`+e.meta+`</span>`+U(`fit`)+`</button>`]}),u=i.infinito&&!t.editando?mt.flatMap((e,n)=>{let r=It(i.board,e).length;if(r<3)return[];let a=Et(e,r);return[`<button class="verZona" data-zona="`+(Ke.length+n)+`" aria-label="Ubicar `+a.titulo+`, `+r+` de `+a.meta+`">`+qo(t.imagen,[tt(e)])+`<b>`+a.titulo+`</b><span>`+r+`/`+a.meta+`</span>`+U(`fit`)+`</button>`]}):[],f=s.map(e=>{let n=e.listo?`lista`:e.puede?`posible`:``,r=e.pista?`<button class="atajo`+(e.puede?``:` avance`)+`" data-probar="`+e.id+`" aria-label="Probar `+d[e.pista.pieza]+` para `+e.nombre+`">Probar</button>`:``,a=e.ruta+(e.puede?` <em>Ahora</em>`:``);return`<div class="porHacer `+n+`"><button class="verMeta" data-objetivo="`+e.id+`">`+qo(t.imagen,e.fichas,e.calles,e.id===3&&!!i.reto&&Kt(i.reto.tipo))+`<span class="textoMeta"><small>`+a+`</small><b>`+e.nombre+`</b><span>`+e.detalle+`</span></span>`+(e.listo?Jo:``)+`</button>`+r+`</div>`}).join(``),p=new Map,m=Xo(t,p);e.insertAdjacentHTML(`beforeend`,(f||(m?``:o(`¡Completaste todos los objetivos actuales!`)))+m+(u.length?`<div class="tituloZonas">Paisajes en crecimiento</div>`+u.join(``):``)+(l.length?`<div class="tituloZonas">Regiones · +50 pts</div>`+l.join(``):``));for(let t of e.querySelectorAll(`[data-objetivo]`))t.onclick=()=>r.elegir(Number(t.dataset.objetivo));for(let t of e.querySelectorAll(`[data-probar]`)){let e=s.find(e=>e.id===Number(t.dataset.probar));t.onclick=()=>r.probar(e.id,e.pista)}for(let n of e.querySelectorAll(`[data-ejemplo]`))n.ontoggle=()=>{n.open&&(Qn(n.querySelector(`canvas`),wt[Number(n.dataset.ejemplo)],t.zona),n.ontoggle=null)};for(let t of e.querySelectorAll(`[data-tramo]`)){let e=Number(t.dataset.tramo);t.onclick=()=>r.probar(e,p.get(e))}for(let t of e.querySelectorAll(`[data-zona]`))t.onclick=()=>r.ubicar(Number(t.dataset.zona))}function Qo(e,t,n){let r=0;function i(){window.clearTimeout(r),e.replaceChildren()}function a(t){i(),e.classList.remove(`abajo`);let a=document.createElement(`button`);a.className=`siguiente reto`,a.innerHTML=`<span><small>Nuevo reto</small><strong>`+t.texto+`</strong></span>`,a.onclick=()=>n(3),e.append(a),a.onfocus=a.onpointerdown=()=>window.clearTimeout(r),a.onblur=a.onpointercancel=()=>{r=window.setTimeout(i,1800)},r=window.setTimeout(i,3600)}function o(o,s,c){i();let{nombres:l,siguiente:u,etiqueta:f}=o,p=l.length<=2?l.join(` y `):l[0]+` y `+(l.length-1)+` más`;e.classList.toggle(`abajo`,c),e.innerHTML=`<div class="ganado">
      <span class="medalla">${U(`check`)}</span>
      <span><small>${f}</small><strong>${p}</strong></span>
      <span class="premio">${s}</span></div>`;function m(){if(o.reto)return a(o.reto);if(!u)return i();let s=o.nuevo?u.pedido?`Nuevo pedido`:`Nuevo objetivo`:`Siguiente objetivo`,c=document.createElement(`button`);c.className=`siguiente`,c.setAttribute(`aria-label`,[s,u.titulo,...u.trio.map(e=>d[e])].join(` · `)),c.innerHTML=`<span><small>${s}</small><strong>${u.titulo}</strong></span>
        <span class="miniaturas" aria-hidden="true">${u.trio.map(e=>t(e)).join(``)}</span>`,c.onclick=()=>n(u.r),e.replaceChildren(c),c.onfocus=c.onpointerdown=()=>window.clearTimeout(r),c.onblur=c.onpointercancel=c.onpointerup=()=>{window.clearTimeout(r),c.matches(`:focus-visible`)||(r=window.setTimeout(i,2e3))},r=window.setTimeout(i,4500)}r=window.setTimeout(m,u?2350:3200)}return{mostrar:o,cerrar:i,presentar:a}}function $o(e,t,n,r,i){let{estrenos:a,pedidos:o,cumplidos:s,hitos:c,distancias:l}=t;if(!l.length&&!c.length&&!a.length&&!o.length&&!s.length&&!(t.reto&&i))return null;let u=[...l.map(e=>$t[e.tipo].titulo),...c.map(e=>e.titulo),...a.map(e=>on[e].titulo),...o.map(e=>e.titulo),...s.map(e=>Ke[e].titulo),...t.reto&&i?[i.titulo]:[]],d=l.length?l.flatMap(e=>e.celdas):[n];if(l.length)l.some(e=>e.tipo===`camino`)&&Tt(e.board.get(n)?.def)===`pueblo`&&!d.some(e=>e.q===n.q&&e.r===n.r)&&pt(n).some(e=>d.some(t=>t.q===e.q&&t.r===e.r))&&d.push(n);else if(t.reto&&t.recorrido)for(let e of t.recorrido)(e.q!==n.q||e.r!==n.r)&&d.push(e);else if(a.length||o.length){let r=pt(n),i=t=>t.map(t=>Tt(e.board.get(t)?.def)).sort().join(`/`),s=o.length?[...o[0].trio].sort().join(`/`):``,c=0;for(let e=0;e<6;e++){let o=[r[e],r[(e+1)%6]],l=t.vertices&1<<e?t.esquinas[c++]:-1;if(a.length?l===a[0]:i([n,...o])===s){d.push(...o);break}}}else{let r=c.length?It(e.board,c[0].zona):s.length?nn(e.board,e.regiones[s[0]].inicio):ut(e.board,n,t);for(let e of r)(e.q!==n.q||e.r!==n.r)&&d.push(e)}let f=[...a.map(e=>e%3),...o.map(e=>e.ruta)],p=e.fin?void 0:f.map(e=>r[e]).find(e=>e&&(e.pedido||!e.completo)),m=!e.fin&&e.clasico?r.find(e=>!e.completo):void 0,h=!e.fin&&t.reto?e.reto:void 0;return{nombres:u,celdas:d,etiqueta:l.length?`¡Recorrido completo!`:a.length?`¡Objetivo cumplido!`:o.length?`¡Pedido entregado!`:c.length?ot[c[0].zona]+` · `+d.length+` fichas`:s.length?`¡Región completa!`:`¡Reto cumplido!`,siguiente:p??m,reto:p?void 0:h,nuevo:!!(p||h)}}function es(e,t){let n=e.querySelector(`strong`),r=e.querySelector(`small`),i=e.querySelector(`[role=group]`),a=new Map,o=``,s=0,c=matchMedia(`(orientation: landscape) and (max-height: 550px)`),[l,u]=e.querySelectorAll(`.carruselPlaza > button`);function d(){let e=c.matches?i.scrollTop:i.scrollLeft,t=c.matches?i.scrollHeight-i.clientHeight:i.scrollWidth-i.clientWidth;l.disabled=e<=1,u.disabled=e>=t-1}function f(e){let t=Math.max(48,(c.matches?i.clientHeight:i.clientWidth)-66);c.matches?i.scrollTop+=e*t:i.scrollLeft+=e*t}l.onclick=()=>f(-1),u.onclick=()=>f(1),i.onscroll=d,new ResizeObserver(d).observe(i);function p(t){let n=i.querySelector(`button:empty`);if(!n||e.hidden)return;let r=Number(n.value),o=document.createElement(`canvas`),c=tr(o,`soto`,t,void 0,void 0,0,r,128);c.dibujar(),c.liberar(),a.set(t+r,o),n.append(o),s=requestAnimationFrame(()=>p(t))}return{ocultar(){e.hidden=!0,cancelAnimationFrame(s)},mostrar({modelos:l,casas:u},f,m){let h=m+l.join(`-`);e.hidden=!1,n.textContent=ee[f],r.textContent=u===1?`1 Casa`:u+` Casas`,r.title=`Fichas de Casas conectadas en este pueblo`,h!==o&&(o=h,i.replaceChildren(...l.map(e=>{let n=document.createElement(`button`);n.type=`button`,n.title=ee[e],n.setAttribute(`aria-label`,n.title),n.value=String(e),n.onclick=()=>t(e);let r=a.get(m+e);return r&&n.append(r),n})),i.scrollLeft=i.scrollTop=0),cancelAnimationFrame(s),s=requestAnimationFrame(()=>p(m));for(let e of i.querySelectorAll(`button`)){let t=Number(e.value)===f;if(e.setAttribute(`aria-pressed`,String(t)),!t)continue;let n=c.matches,r=n?e.offsetTop:e.offsetLeft,a=r+(n?e.offsetHeight:e.offsetWidth),o=n?i.clientHeight:i.clientWidth,s=n?`scrollTop`:`scrollLeft`;r<i[s]?i[s]=r:a>i[s]+o&&(i[s]=a-o)}d()}}}function ts(e,t){if(e.cortes)return t||(e.cortes===1?`1 corte`:e.cortes+` cortes`);if(e.extra){let n=`+`+e.extra+(e.extra===1?` turno`:` turnos`);return t?t+` · `+n:n}return t}function ns(e,t,n){return n?e?`conservar`:`confirmar`:e&&!t?`sin marca`:`probar`}function rs(e,t){return t.timeStamp-e.timeStamp<320&&Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)<26}var is=[`Volcán`,`Agujas`,`Dos cumbres`,`Glaciar`,`Filo`,`Pirámide`];function as(e,t,r,i){let a=Tt(e.def),o=n(e.def);if(a===`bosque`)return qn(e,t).replace(/^Bosque (?:de )?/,``).replace(/^./,e=>e.toUpperCase());if(A(e)===`deshielo`&&i===void 0)return`Deshielo`;if(a===`monte`)return i===void 0?Fn(e,t):is[i];if(a===`pueblo`)return v(r.filter(t=>G(t.cell)===G(e.cell)));if(a===`lago`)return(pt(e.cell).some(e=>t.get(e)?.def.kind===`linde`)?On:Tn)[o];if(a===`turbal`)return[`Pozas`,`Hilos`,`Laguna`][o];if(A(e)===`ribera`)return V[o];if(A(e)===`empalme`)return`Empalme rural`;if(a===`pradera`)return[`Pasto bajo`,`Coirones`,`Mallín en flor`,`Vega de lupinos`][o];if(a===`soto`)return ee[o];if(a===`linde`)return sr[o];if(Gt(a))return o?Gn[a][o]:d[a];if(Mt(a)){let t=r.find(t=>G(t.cell)===G(e.cell)&&!t.ala);if(t)return le(t)}return d[a]}function os(e,t){let n=Tt(e.def);if(Mt(n)){let{salidas:n,centro:r}=xn(e,t),i=n.filter(Boolean).length;return i?i>2?`Cruce`:r===`adoquines`?`Adoquines`:i===2?`Calle`:`Acceso`:``}let r=pt(e.cell).filter(e=>t.get(e)?.def.kind===n).length;return r?n===`monte`?`Cordillera`:n===`lago`?r>1?`Cuenca`:`Canal`:n===`bosque`?`Arboleda`:``:``}var ss=e=>Mt(e)||Gt(e)||e===`soto`||e===`linde`;function cs(e,t){return t===`lago`||t===`turbal`||t===`pradera`||e===`pradera`||e===`monte`||t===`bosque`||t===`monte`||Mt(t)?!0:ss(t)&&(ss(e)||e===`lago`)}function ls(e){let{clasico:t,logros:n,mano:r,abiertos:i,paisajes:a}=e,o=i.map(t=>({c:t,lados:pt(t).map(t=>Tt(e.board.get(t)?.def))}));return y.map((i,s)=>{let c=t?s:h(n,s),l=t?[s]:_e(s),u=l.filter(e=>n[e]).length,d=u===l.length,f=e.pedidos.find(e=>e.ruta===s),p=t=>r.filter(n=>{if(d&&!f)return!1;let r=f?.trio??a[t].trio;if(!r.some(e=>e===n))return!1;let i=se(e.patron(n));return o.some(({c:a,lados:o})=>{if(!lt(r,n,o))return!1;for(let r=0;r<i;r++){let o=e.calcular(a,n,i===1?void 0:r);if(o&&!e.bloqueada(o)&&(f?o.pedidos.includes(f):o.estrenos.includes(t)))return!0}return!1})}),m=p(c);if(e.crecimiento&&!f&&!d&&!m.length)for(let e of l){if(e===c||n[e])continue;let t=p(e);if(t.length){c=e,m=t;break}}let g=f&&(e.restantes<=1||e.board.cells.size-f.desde+1>=6),_=e.estricto&&g&&!m.length?void 0:f,v=_??a[c],y=_||e.crecimiento?null:a[c].abre,b=e.cuencas&&e.crecimiento&&!_&&!d?_t(e.crecimiento,s):void 0,x=b&&v.trio.some(e=>e===b.pieza)?b:void 0,S=c===1&&!_&&!d?e.faltanCasas:0,C=S?{valor:5-S,meta:5,texto:S===1?`Falta una ficha de Casas.`:`Faltan `+S+` fichas de Casas.`}:void 0,w=C?`Primeras casas`:v.titulo;return{nombre:i,r:s,indice:c,espera:x,inicioPueblo:C,titulo:w,trio:v.trio,abre:y,pasos:l,progreso:u,completo:d,posibles:m,pedido:_}})}var us=new Intl.ListFormat(`es-AR`,{type:`disjunction`});function ds(e,t){if(!e.crecimiento)return``;let n=Nt(t);if(n===1&&e.faltanCasas){let n=5-e.faltanCasas+1;return t===`pueblo`?`Casas · `+n+`/5`:``}let r=_t(e.crecimiento,n,e.cuencas);return r&&r.valor<r.meta?d[r.pieza]+` · `+(r.valor+1)+`/`+r.meta:``}function fs(e,t){let n=e.crecimiento;if(!n)return``;if(t===1&&e.faltanCasas){let t=5-e.faltanCasas;return`<div class="crecimientoRuta">
      <div><b>Fichas de Casas</b><strong>${t}/5</strong></div>
      <progress aria-label="Fichas de Casas" max="5" value="${t}"></progress>
      <small>Cuentan las que tienen calle y las que no. Podés repartirlas por el mapa.</small></div>`}let r=t===1?e.faltanParaOtraPlaza:0,i=r?`<small>Para otra Plaza, sumá `+(r===1?`una ficha`:r+` fichas`)+` de Casas.</small>`:``,a=_t(n,t,e.cuencas);if(!a)return`<div class="crecimientoRuta completa">✓ `+Ht[t].filter(e=>n.abiertas.includes(e)).map(e=>d[e]).join(` y `)+` disponibles`+i+`</div>`;let{pieza:o,meta:s,valor:c}=a,l=e=>n.abiertas.includes(e)||!on.some(t=>t.abre===e),u=Ht[t].filter(l),f=_e(t).filter(t=>on[t].abre&&!e.logros[t]&&on[t].trio.every(l)),p=f.length?` +3 por `+us.format(f.map(e=>on[e].titulo))+`.`:``,m=(e.cuencas?8:3)-(e.board.cells.size-n.ultimo),h=o===`mercado`?e.faltanParaMercado:0,g=h?`Sumá `+(h===1?`una ficha más`:h+` fichas más`)+` de Casas para abrir el Mercado.`:``,_=c<s?`+1 por ficha de `+us.format(u.map(e=>d[e]))+`.`+p+(h?` `+g:``):h?g:m>1?`Puede aparecer en `+m+` turnos.`:o===`faro`?`Puede aparecer cuando haya costa libre.`:`Puede aparecer en la próxima mano.`;return`<div class="crecimientoRuta">
    <div><b>Próxima ficha · ${d[o]}</b><strong>${c>=s&&!h?`✓`:Math.min(c,s)+`/`+s}</strong></div>
    <progress aria-label="Avance hacia ${d[o]}" max="${s}" value="${Math.min(c,s)}"></progress>
    <small>${_}</small>${i}</div>`}function ps(e,t){let{completo:n,posibles:r,pasos:i,pedido:a,indice:o}=e;if(e.inicioPueblo)return`Si querés preparar el pueblo, dejá que dos calles apunten al mismo hueco.`;if(e.espera)return`Seguí ampliando `+e.nombre+` para conseguir `+d[e.espera.pieza]+`.`;if(n&&!a)return i.length===1?`Trío completado`:`Ruta completa`;let s=r.length?`Podés completarlo con `+r.map(e=>d[e]).join(` o `):`Juntá las tres fichas en una esquina`;if(!t)return s;let c=!a&&o===1?`Las dos calles de Casas deben llegar a la Plaza. Cerrá sin cortes.`:!a&&o===2?`La calle de Casas debe llegar al Muelle. Cerrá sin cortes.`:`Cerrá sin cortar caminos ni arroyos.`;return s+`. `+c}function ms(e,t,n){let r=e=>document.getElementById(e),i=r(`objetivos`),a=r(`recetas`),o=r(`ampliado`),s,c,l=[],u=!1,f,p,m=!1,h=0;function g(e=!1){clearTimeout(h),p?.setAttribute(`aria-expanded`,`false`),e&&p?.focus({preventScroll:!0}),o.hidden=!0,p=void 0,m=!1}function _(i,a,c){if(clearTimeout(h),p===i){m=c;return}p?.setAttribute(`aria-expanded`,`false`),p=i,m=c;let{nombre:l,titulo:u,trio:f,abre:_,completo:v,posibles:y,progreso:b,pasos:x,r:S,pedido:C}=a,w=x.length===1;i.setAttribute(`aria-expanded`,`true`);let T=w?[]:fn(S).filter(e=>s.regiones[e].inicio),E=s.trazado?Ke:ln,D=r(`viajesTrio`);D.replaceChildren(...T.map(t=>{let r=E[t],i=s.regiones[t].cantidad,a=document.createElement(`button`);return a.className=`verRegion`,a.innerHTML=e(r.tipo)+`<span><b>`+r.titulo+` · `+i+`/`+r.meta+(i===r.meta?` ✓`:``)+`</b><small>`+r.texto+`</small></span>`+U(`fit`),a.setAttribute(`aria-label`,`Ver en el mapa · `+r.titulo+` · `+i+` de `+r.meta+`. `+r.texto),a.onclick=()=>{g(),n(t)},a})),D.insertAdjacentHTML(`afterbegin`,fs(s,S)),o.classList.toggle(`conRegiones`,T.length>0);let O=v&&!C&&T.length>0;r(`fichasTrio`).hidden=O,r(`pistaTrio`).hidden=O,r(`nombreTrio`).textContent=O?l:u;let k=a.inicioPueblo?[`pueblo`]:f;if(r(`fichasTrio`).innerHTML=k.map(t=>`<div>`+e(t)+`<b>`+d[t]+`</b></div>`).join(U(`plus`)),r(`pistaTrio`).textContent=ps(a,s.actualizada),r(`pistaTrio`).classList.toggle(`posible`,y.length>0),a.inicioPueblo)r(`progresoTrio`).textContent=l,r(`premioTrio`).textContent=a.inicioPueblo.texto;else if(C){let e=s,t=Math.min(e.restantes,6-e.board.cells.size+C.desde);r(`progresoTrio`).textContent=`Pedido · `+(t===1?`Último turno`:t+` turnos`),r(`premioTrio`).textContent=`+45 pts · ✓ Sello de `+l}else{r(`progresoTrio`).textContent=O?`✓ 3 tríos`:w?`Clásico`:l+` · `+b+` de `+x.length;let e=s.actualizada?1:2,t=s.infinito?`+50 pts`:`+`+e+(e===1?` turno`:` turnos`),n=_?`Abre `+d[_]:`Sello de `+l,i=!w&&(!s.crecimiento||b===x.length-1);r(`premioTrio`).textContent=O?`+50 por región`:v?`✓ `+(w?u:`Sello de `+l):(i?n+` · `:``)+t}r(`verRuta`).textContent=w?`Ver tríos`:`Ver ruta`,r(`verRuta`).onclick=()=>{g(!0),t(S)},o.hidden=!1,o.scrollTop=0}function v(n,r,v,y=!1){if(g(),i.hidden=y||!v,!v||c===n.board&&r===f&&y===u)return;let b=n.trazado?Ke:ln;if(s=n,c=n.board,f=r,l=ls(n),u=y,y){a.replaceChildren();return}let x=l.map(r=>{let{nombre:i,titulo:a,trio:s,posibles:c,progreso:l,pasos:u,r:f,pedido:v}=r,y=r.completo&&!v,x=document.createElement(`button`);x.classList.toggle(`hecho`,y),x.classList.toggle(`posible`,c.length>0);let S=v?Math.min(n.restantes,6-n.board.cells.size+v.desde):0;v&&(x.classList.add(`pedido`),S<=2&&x.classList.add(`ultimo`));let C=y?`Completado`:c.length?`Disponible este turno`:`Ampliar`,w=s.map(e=>d[e]).join(` + `),T=v?`Sello de `+i+` ganado · `+S+(S===1?` turno`:` turnos`):i+` · `+l+` de `+u.length;x.setAttribute(`aria-label`,[(v?`Pedido · `:``)+a,w,T,C].join(` · `)),x.setAttribute(`aria-expanded`,`false`),x.setAttribute(`aria-controls`,o.id);let E=n.clasico?``:`<em>`+u.map(e=>`<i class="`+(n.logros[e]?`ganado`:``)+`"></i>`).join(``)+`</em>`,D=`<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`,O=y?U(`check`):c.length?U(`star`):D,k=Go(n,r);if(k){let r=Vo(n,k),i=Kt(k.tipo),a=Kt(k.tipo)?Xe[k.tipo].turnos:5;x.classList.remove(`hecho`),i&&x.classList.add(`cuenca`);let o=zo(n),s=k.meta>1?`<strong>`+k.cantidad+`/`+k.meta+`</strong>`:``,c=k.tipo===`agua`?`Enlaces de agua`:k.titulo;return x.classList.add(`regional`,`pedido`,`retoPaisaje`),x.classList.toggle(`posible`,o),x.classList.toggle(`ultimo`,r<=2),x.removeAttribute(`aria-expanded`),x.removeAttribute(`aria-controls`),x.setAttribute(`aria-haspopup`,`dialog`),x.title=k.texto,x.setAttribute(`aria-label`,`Reto · `+k.texto+` · `+r+(r===1?` turno`:` turnos`)+(o?` · Disponible este turno`:``)),x.innerHTML=`<b><span class="nombrePedido">`+c+`</span>`+(o?U(`star`):D)+`</b><span>`+k.fichas.map(t=>e(t,!1,i)).join(``)+s+`</span><em aria-hidden="true">`+Array.from({length:a},(e,t)=>`<i class="`+(t<r?`ganado`:``)+`"></i>`).join(``)+`</em>`,x.onpointerenter=()=>{m||g()},x.onclick=()=>{g(),t(3)},x}let A=r.inicioPueblo?{...r.inicioPueblo,pieza:`pueblo`}:r.espera;if(A){let{valor:t,meta:n,pieza:r}=A,a=t>=n?`En espera`:t+`/`+n;x.classList.add(`enCurso`),x.innerHTML=`<b>`+i+`<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></b><span>`+e(r)+`<strong>`+a+`</strong></span><progress max="`+n+`" value="`+Math.min(t,n)+`"></progress>`,x.setAttribute(`aria-label`,i+` · Avance hacia `+d[r]+` · `+a+` · Ver ruta`)}let j=(n.clasico?[]:fn(f).filter(e=>n.regiones[e].inicio)).find(e=>n.regiones[e].cantidad<b[e].meta);if(y&&j!==void 0){let t=b[j];x.classList.add(`regional`);let r=n.regiones[j].cantidad,a=`<em>`+Array.from({length:t.meta},(e,t)=>`<i class="`+(t<r?`ganado`:``)+`"></i>`).join(``)+`</em>`;x.innerHTML=`<b>`+t.titulo+`<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></b><span>`+e(t.tipo)+`<strong>`+r+`/`+t.meta+`</strong></span>`+a,x.setAttribute(`aria-label`,i+` · `+t.titulo+` · `+n.regiones[j].cantidad+` de `+t.meta+` · Ver regiones`)}else if(!A){let t=v?`<span class="nombrePedido">`+a+`</span>`:a,n=v?`<em aria-hidden="true">`+Array.from({length:6},(e,t)=>`<i class="`+(t<S?`ganado`:``)+`"></i>`).join(``)+`</em>`:E;x.innerHTML=`<b>`+t+O+`</b><span>`+s.map(t=>e(t)).join(``)+`</span>`+n}return x.onpointerenter=e=>{e.pointerType!==`mouse`||e.buttons||m||(clearTimeout(h),h=window.setTimeout(()=>_(x,r,!1),p?45:115))},x.onclick=()=>{p===x&&m?g():_(x,r,!0)},x});a.replaceChildren(...x)}return r(`cerrarTrio`).innerHTML=U(`close`),r(`cerrarTrio`).onclick=()=>g(!0),i.onpointerenter=()=>clearTimeout(h),i.onpointerleave=()=>{clearTimeout(h),!m&&p&&(h=window.setTimeout(()=>g(),95))},window.addEventListener(`pointerdown`,e=>{i.contains(e.target)||(m&&e.target===r(`game`)&&e.stopPropagation(),g())},!0),document.addEventListener(`focusin`,e=>{i.contains(e.target)||g()}),window.addEventListener(`blur`,()=>g()),{actualizar:v,cerrar:g,get metas(){return l},get abierto(){return!!p}}}var hs=[{lugar:`Lácar`,tipo:`trios`,meta:2,texto:`Tríos distintos`,icono:`lago`},{lugar:`Lolog`,tipo:`servicios`,meta:4,texto:`Casas conectadas`,icono:`pueblo`},{lugar:`Quila Quina`,tipo:`regiones`,meta:2,texto:`Regiones completas`,icono:`bosque`},{lugar:`Meliquina`,tipo:`puentes`,meta:1,texto:`Enlaces dobles`,icono:`linde`},{lugar:`Traful`,tipo:`sellos`,meta:2,texto:`Sellos`,icono:`monte`},{lugar:`La Angostura`,tipo:`pedidos`,meta:7,texto:`Pedidos entregados`,icono:`mercado`},{lugar:`Bariloche`,tipo:`estrellas`,meta:5,texto:`Estrellas`,icono:`hosteria`}];function gs(e){let t=hs[(e-1)%hs.length],n=Math.floor((e-1)/hs.length);return{...t,meta:t.meta+Math.ceil(t.meta*Math.min(n,4)/3)}}var _s=e=>e>0?`+`+e:e<0?`−`+Math.abs(e):`0`;function vs({tipo:e,valor:t,meta:n}){let r=n-t,[i,a,o]={trios:[`Armá`,`trío distinto`,`tríos distintos`],servicios:[`Conectá`,`casa`,`casas`],regiones:[`Completá`,`región`,`regiones`],puentes:[`Hacé`,`enlace doble`,`enlaces dobles`],sellos:[`Obtené`,`sello`,`sellos`],pedidos:[`Entregá`,`pedido`,`pedidos`],estrellas:[`Ganá`,`estrella`,`estrellas`]}[e];return i+` `+r+` `+(r===1?a:o)}function ys(e,t,n){let{nivel:r,lugar:i,valor:a,texto:o,meta:s,completa:c,icono:l,repeticion:u}=e,d=u?`Práctica`:`Nivel `+r,f=c?`✓ Meta cumplida`:vs(e),p=u?`No suma a la campaña.`:c&&!n?`Terminá el mapa para avanzar.`:``;return`<div class="avanceMapa${c?` ganado`:``}">
    <span aria-hidden="true">${t(l)}</span>
    <div><b>${d} · ${i}</b>
      <span>${f}<strong>${a}/${s}</strong></span>
      <progress value="${a}" max="${s}" aria-label="${o}" aria-valuetext="${a} de ${s}">${a}/${s}</progress>
      ${p?`<small>`+p+`</small>`:``}
    </div></div>`}function bs(e){let{historial:t,repeticion:n}=e,r=t.at(-1)?.despues.nivel??1,i=n?r:e.nivel,a=hs.map((e,t)=>{let n=t+1+hs.length*Math.floor((i-1)/hs.length),a=n<r,o=a?`cumplida`:n===r?`actual`:`pendiente`;return`<li class="${o}" aria-label="Etapa ${n}, ${e.lugar}, ${o}" title="${e.lugar}"${n===r?` aria-current="step"`:``}>${a?`✓`:n}</li>`}).join(``),o=n?`En `+gs(r).lugar:`Sigue `+gs(i+1).lugar,s=!n&&(e.tipo===`puentes`||e.tipo===`regiones`)?e.datos.trios>=5&&!e.datos[e.tipo]?`Sumaste un paso con 5 tríos.`:!e.completa&&e.datos.trios<5&&!e.datos[e.tipo]?`5 tríos distintos también suman un paso.`:``:``,c=`<section class="rutaCampana">
    <div><b>Etapas de campaña</b><span>${o}</span></div>
    <ol aria-label="Etapas de campaña">${a}</ol>
    ${s?`<small>`+s+`</small>`:``}</section>`;if(!t.length)return c;let l=t.slice(-7),u=Math.max(1,...l.map(e=>e.datos.puntos)),d=l.map(({datos:e},n)=>`<li aria-label="Mapa ${t.length-l.length+n+1}, ${e.puntos} puntos, ${e.trios} tríos">
      <b>${e.puntos}</b><i style="height:${Math.max(4,Math.round(53*e.puntos/u))}px"></i><span>${e.trios}/9</span></li>`).join(``),f=l.at(-1).datos,p=l.at(-2)?.datos;return`${c}<section class="historia"><div><b>Puntos y tríos</b><span>Último mapa</span></div><ol>${d}</ol>${p?`<div class="comparacion"><span>Último vs. anterior</span><b>${_s(f.puntos-p.puntos)} pts · ${_s(f.trios-p.trios)} ${Math.abs(f.trios-p.trios)===1?`trío`:`tríos`}</b></div>`:``}</section>`}var xs=[{q:0,r:1},Yt,{q:1,r:0}],Ss=[`monte`,`soto`,`linde`,`faro`,`bosque`,`hosteria`,`refugio`,`pueblo`,`mercado`,`termas`,`chacra`,`turbal`,`pradera`,`lago`];function Cs(e,t,n,r){if(t.inicioPueblo){let t=new de(R(193));return[[-1,1,5],[0,1,4],[-2,1],[-2,2],[-1,2]].forEach(([e,n,r],i)=>{let a=Ye(`pueblo`,94+i,17*i);a.caserio=!0,a.patron=r===void 0?`libre`:`acceso`,a.rumbo=r,t.put(a,0,{q:e,r:n})}),nr(e,t,n,`caserio`)}let i=[...t.trio].sort((e,t)=>Ss.indexOf(e)-Ss.indexOf(t)),a=r&&!t.pedido&&(t.indice===1||t.indice===2),o=[n,a,...i].join(`/`),s=new de(R(193));i.forEach((e,t)=>{let n=e===`monte`&&t===0?23:0,r=Ye(e,94+t,n);e===`pueblo`&&(r.caserio=!0),ie(e)&&(r.patron=`libre`),a&&e===`pueblo`&&(r.patron=`recta`,r.rumbo=t),s.put(r,0,xs[t])}),nr(e,s,n,o)}var ws=e=>new kt(e,!1,!1,!0,!0,!1,1);function Ts(){let e=ws(9);if(!e.place({q:0,r:0},`pueblo`,0,0)||!e.place({q:1,r:0},`soto`))throw Error(`Inicio inválido en Dos calles`);return e}function Es(e){return e.actualizada?[`Calles`,`Lagos`,`Tríos`]:[`Lagos`,`Tríos`]}function Ds(e,t){let n=t===`Calles`,r=t===`Lagos`,i=n?Ts():new kt(r?15:95,e.clasico,!e.trazado,e.actualizada);n||(i.place({q:0,r:0},`lago`),i.place({q:1,r:0},`bosque`));let a=n?`pueblo`:r?`lago`:`monte`;function o(t){let r={q:n||t?0:1,r:1},o=n?t?5:4:void 0,s=i.calcular(r,a,o);return{celda:r,premio:e.infinito?{...s,extra:0}:s,board:i.preview(r,a,0,o)}}return{antes:o(!1),despues:o(!0)}}var Os={Calles:[`La calle queda cortada.`,`Las dos calles llegan a la plaza.`,`Girar ficha`],Lagos:[`Los lagos están separados.`,`Los lagos comparten un borde.`,`Juntar lagos`],Tríos:[`El cerro solo toca el bosque.`,`¡Parque! Tres fichas en una esquina.`,`Mover el cerro`]};function ks(e,t,n,r){let{antes:i,despues:a}=Ds(n,r),[s,c,l]=Os[r],u=r===`Calles`;e.innerHTML=`<button id="prueba" aria-labelledby="accionPrueba" aria-describedby="valorPrueba"><canvas aria-hidden="true"></canvas><span id="valorPrueba" aria-live="polite" aria-atomic="true"></span><span id="accionPrueba" class="primary"></span></button>`;let d=e.querySelector(`button`),f=e.querySelector(`canvas`),p=e.querySelector(`#valorPrueba`),m=e.querySelector(`#accionPrueba`),h=new An(f);h.setSize(600,468);let g=u?8.7:9.85,_=g*f.height/f.width,v=new me(-g/2,g/2,_/2,-_/2,.1,70),y=new fe,b=new ye;y.add(b);let x=new Bt({vertexColors:!0,side:2}),S=Pn({q:0,r:1}).x,C=Pn(i.celda),w=Pn(a.celda),T=matchMedia(`(prefers-reduced-motion: reduce)`).matches,E,D;function O(e){E&&Nn(E),E=new o;let n=$n(e.board,t);for(let{cell:t}of e.board.cells.values()){let r=n(t,x);E.add(r),t.q===e.celda.q&&t.r===e.celda.r&&(D=r)}y.add(E)}function k(e){let t=S+Math.max(0,C.x/2-S)*(1-e),n=r===`Tríos`?-1.95:-1.53;v.position.set(t,13,n+10),v.lookAt(t,0,n),h.render(y,v)}function A(e){if(!u&&!e)return;let t=r===`Tríos`?new W(S,0,-1):w.clone().lerp(Pn({q:u&&e?1:0,r:0}),.5);t.project(v);let n=f.getContext(`2d`);n.save(),n.translate((1+t.x)*f.width/2,(1-t.y)*f.height/2),n.beginPath(),n.arc(0,0,22,0,Math.PI*2),n.fillStyle=e?`#176148`:`#ab421f`,n.fill(),n.strokeStyle=`#fff7df`,n.lineWidth=3,n.stroke(),n.lineWidth=5,n.lineCap=`round`,n.lineJoin=`round`,n.stroke(new Path2D(e?`M-10 0l7 7 13-15`:`M-7-7L7 7M7-7L-7 7`)),n.restore()}function j(e){let t=e?a:i,{puntos:n,extra:r}=t.premio;O(t),k(Number(e)),A(e),(e||T)&&Nn(E),d.classList.toggle(`acierto`,e);let o=r?` · +`+r+(r===1?` turno`:` turnos`):``,f=e&&!i.premio.impedida?`<s aria-hidden="true">+`+i.premio.puntos+`</s> `:``,h=t.premio.impedida?`No encaja`:f+`+`+n+` pts`+o;p.innerHTML=`<strong>`+h+`</strong>`+(e?c:s),m.innerHTML=e?U(`undo`)+`Repetir`:(u?U(`turn`):``)+l,d.onclick=e?()=>j(!1):M}function M(){if(T)return j(!0);d.onclick=null;let e=performance.now();function t(n){if(!f.isConnected||!f.closest(`dialog[open]`))return;let r=Math.min(1,Math.max(0,(n-e)/360));if(r===1)return j(!0);let i=r*r*(3-2*r);D.position.lerpVectors(C,w,i),D.position.y+=.55*Math.sin(Math.PI*r),u&&(D.rotation.y=i*Math.PI/3),k(i),requestAnimationFrame(t)}requestAnimationFrame(t)}j(!1)}var As=e=>document.getElementById(e),js=e=>As(e);function Ms(e,t,n,r){if(Io(e,n))return`Listo para colocar`;if(e.completo&&!e.pedido)return``;if(e.espera)return`Seguí ampliando `+e.nombre+` para conseguir `+d[e.espera.pieza]+`.`;if(r&&!r.completa)return t.mano.includes(r.pieza)?`Otra variante de `+d[r.pieza]:Po(r.pieza,No(t,e));if(t.actualizada&&!e.pedido){if(e.indice===1)return`Uní ambas casas a la plaza por calle.`;if(e.indice===2)return`Uní las casas al muelle por calle.`}return r?.completa?``:`Juntá las tres en una esquina.`}function Ns(e,t){if(e.pedido)return`+45 pts · ${Ho(Uo(t,e))}`;if(e.completo)return t.clasico?`✓ Completado`:`✓ Sello de `+e.nombre;if(t.infinito)return`+50 pts`;let n=t.actualizada?1:2;return`+50 pts · +${n} ${n===1?`turno`:`turnos`}`}function Ps(e,t,n){if(Io(t,e.previa))return`<button id="volverAlMapa">Volver al mapa</button>`;if(t.espera)return``;if(n&&!e.editando){let e=n.completa?`Probar `+d[n.pieza]:U(`fit`)+` Ver hueco`;return`<button id="verHueco" class="${n.completa?`probar`:``}">${e}</button>`}return e.partida.clasico||t.completo||t.pedido||e.partida.crecimiento&&t.progreso<t.pasos.length-1?``:t.abre?`<span class="desbloqueo"><span aria-hidden="true">${e.imagen(t.abre)}</span><span>Desbloqueás<b>${d[t.abre]}</b></span></span>`:`<span class="desbloqueo">Sello de `+t.nombre+`</span>`}function Fs(e,t){let n=e.partida;if(n.clasico||e.editando)return``;let r=fn(t.r).map(t=>{let r=n.regiones[t],i=(n.trazado?Ke:ln)[t];return!r.inicio||r.cantidad>=i.meta?``:`<button data-region="${t}" aria-label="Ubicar ${i.titulo}, ${r.cantidad} de ${i.meta}. ${i.texto} +50 puntos">
      <span aria-hidden="true">${e.imagen(i.tipo)}</span>${i.titulo} <b>${r.cantidad}/${i.meta}</b>${U(`fit`)}</button>`}).join(``);return r?`<div class="regionesActivas">${r}</div>`:``}function Is(e,t,n){if(t.inicioPueblo)return`${fs(e.partida,t.r)}<h3>${t.titulo}</h3>
    <figure class="ejemplo"><canvas role="img" aria-label="Un caserío con dos calles hacia un hueco libre"></canvas></figure>
    <p class="pista">Si querés preparar el pueblo, dejá que dos calles apunten al mismo hueco.</p>
    <div class="pieMeta"><button id="volverAlMapa">Volver al mapa</button></div>`;let r=Ms(t,e.partida,e.previa,n),{presentes:i}=Lo(e.partida,t,n,e.previa),a=t.trio.map((e,t)=>{let n=i[t];return`<span class="${n?`presente`:`falta`}"><span class="lectura">${n?`En su lugar`:`Falta`} </span>`+(n?U(`check`):``)+d[e]+`</span>`}).join(``),o=e.partida.clasico?``:`<div class="etapasRuta">`+t.pasos.map(n=>{let r=e.partida.logros[n]>0,i=!r&&n===t.indice;return`<span class="${r?`hecho`:i?`actual`:`futuro`}"><span class="lectura">${r?`Cumplido`:i?`Actual`:`Pendiente`} </span>`+(r?U(`check`):``)+on[n].titulo+`</span>`}).join(``)+`</div>`;return`${fs(e.partida,t.r)}${o}<h3>${t.titulo}</h3>
    <figure class="ejemplo">
      <canvas role="img" aria-label="Tres fichas que comparten una esquina"></canvas>
      <figcaption class="receta">${a}</figcaption>
    </figure>
    ${r?`<p class="pista">`+r+`</p>`:``}
    <div class="pieMeta"><strong>${Ns(t,e.partida)}</strong>${Ps(e,t,n)}</div>
    ${Fs(e,t)}`}function Ls(e){if(e.infinito)return``;if(e.estrellas===3)return`¡Ganaste las tres estrellas!`;let t=e.metas[e.estrellas]-e.puntos;if(t>0)return`Te ${t===1?`falta 1 punto`:`faltan `+t+` puntos`} para la ${[`primera`,`segunda`,`tercera`][e.estrellas]} estrella.`;let n=3-e.sellos;return`Para la tercera estrella conseguí `+[n===1?`un sello`:n?n+` sellos`:``,e.puentes?``:`un enlace doble`].filter(Boolean).join(` y `)+`.`}function Rs({partida:e,imagen:t,campana:n}){let r=e.metas.map((t,n)=>`<span class="${n>=e.estrellas?`sin`:``}">${U(`star`)}${t}</span>`).join(``),i=`<button id="practicar"><span aria-hidden="true">${e.actualizada?t(`pueblo`,!0):t(`lago`)}</span>Practicar</button>`;if(e.infinito){let t=e.board.cells.size,n=e.objetivosGanados.length;return`<div class="total"><b>${e.puntos}</b> puntos</div>
      <p class="pista">${t===1?`1 ficha`:t+` fichas`} · ${n===1?`1 objetivo cumplido`:n+` objetivos cumplidos`}</p>${i}`}return`<div class="total"><b>${e.puntos}</b> puntos</div>
    <div class="umbrales" aria-label="${e.estrellas} de 3 estrellas">${r}</div>
    <p class="pista">${Ls(e)}</p>
    ${n?ys(n,t,!1):``}${i}`}function zs(e){let t=e.partida,n=t.metas.map((e,n)=>`<span class="${n>=t.estrellas?`sin`:``}">${U(`star`)}</span>`).join(``);return`<button id="fotoFinal" aria-label="Ampliar y guardar la postal del mapa"><img alt="" hidden><span>Ver postal</span></button>
    <div class="resumenFinal"><b>${t.puntos} puntos</b><span aria-label="${t.estrellas} estrellas">${n}</span></div>
    ${e.ultimoLogro?`<p class="ultimoLogro">✓ Completaste `+e.ultimoLogro+`</p>`:``}
    ${e.campana?ys(e.campana,e.imagen,!0):``}
    <button id="verGanados" class="enlaceHoja">Cumplidos (${t.objetivosGanados.length})</button>`}function Bs({partida:e,record:t,campana:n,imagen:r}){let i=`<dl>${`<div><dt>Récord</dt><dd>${n?.historial.reduce((e,t)=>Math.max(e,t.datos.puntos),t)??t} pts</dd></div><div><dt>Tríos distintos</dt><dd>${e.logros.filter(Boolean).length}/${e.clasico?3:9}</dd></div>`+(e.clasico?``:`<div><dt>Regiones</dt><dd>${e.regiones.filter((t,n)=>t.cantidad>=(e.trazado?Ke:ln)[n].meta).length}/${Ke.length}</dd></div>`)+(e.estricto?`<div><dt>Retos del mapa</dt><dd>${e.retos}</dd></div>`:``)+(e.actualizada?`<div><dt>Casas conectadas</dt><dd>${e.servicios}</dd></div>
    <div><dt>Pedidos entregados</dt><dd>${e.entregas}</dd></div>
    <div><dt>Sellos</dt><dd>${e.sellos}/3</dd></div>
    <div><dt>Enlaces dobles</dt><dd>${e.puentes}</dd></div>`:``)}</dl>${e.actualizada&&!e.infinito&&e.estrellas<3?`<p>3ª estrella · ${e.metas[2]} pts · 3 sellos · 1 enlace doble</p>`:``}`;return e.infinito||!n?i:ys(n,r,e.fin)+bs(n)+`<details><summary>Detalles de la partida</summary>${i}</details>`}function Vs(){As(`inicioFinal`).hidden=!0,delete As(`metas`).dataset.hoja,As(`misDatos`).hidden=As(`selectorRuta`).hidden=As(`atras`).hidden=!0,As(`titulo`).hidden=As(`seguir`).hidden=!1}function Hs(e,t){let n=As(`metas`),r=As(`selectorRuta`),i=As(`titulo`),a=As(`lista`),o=e.partida.reto,s=e.metas[e.ruta],c=!1,l=e.partida.fin;function u(t){if(c=t===3&&!!o,!c){if(!e.metas[t])return m(`libreta`);s=e.metas[t],e.elegir(t)}m(`objetivo`)}function f(t,r){n.close(),t<3&&e.elegir(t),e.mostrarHueco(r)}function p(t){n.close(),e.localizar(t)}function m(h,g=!1){let _=h===`objetivo`,v=h===`resultado`;n.dataset.hoja=h;let y=h===`practica`;r.hidden=!y,r.setAttribute(`aria-label`,`Elegir práctica`),i.hidden=y,js(`misDatos`).hidden=h!==`puntaje`&&!v,js(`misDatos`).textContent=e.campana?`Bitácora`:`Detalles`,js(`misDatos`).onclick=()=>m(`datos`);let b=_?()=>m(`libreta`):h===`datos`||y&&t!==`practica`?()=>m(t):h===`libreta`&&t===`resultado`?()=>m(`resultado`):e.volverMenu;if(js(`atras`).hidden=!b,js(`atras`).onclick=b??null,n.oncancel=e=>{b&&!n.classList.contains(`postal`)&&(e.preventDefault(),b())},As(`otro`).hidden=!(e.partida.moves&&h===`puntaje`),As(`inicioFinal`).hidden=As(`otra`).hidden=As(`repetir`).hidden=As(`seguir`).hidden=!v,h===`libreta`)i.textContent=e.partida.fin?`Cumplidos`:`Objetivos`,Zo(a,e,l,{elegir:u,probar:f,ubicar:p,cambiar:e=>{l=e,m(`libreta`,!0)}});else if(_){if(i.textContent=c?`Reto del mapa`:e.partida.clasico?`Trío`:s.nombre,c&&o){let t=!e.editando&&!e.previa?.reto?Bo(e.partida):void 0,r=Vo(e.partida,o),i=t?.pieza===`monte`&&e.partida.patron(`monte`)===`deshielo`?`Deshielo`:t&&d[t.pieza],s=o.meta>1?(Kt(o.tipo)?`Mejor tramo `:``)+o.cantidad+`/`+o.meta+` · `:``,c=e.previa?.reto?`<button id="volverAlMapa">Volver al mapa</button>`:t?`<button id="verHueco" class="probar">Probar `+i+`</button>`:``;a.innerHTML=`<h3>${o.titulo}</h3>
          <figure class="ejemplo"><canvas role="img" aria-label="${o.texto}"></canvas>
          <figcaption>${o.texto}</figcaption></figure>
          <p class="pista">${e.previa?.reto?`✓ Listo para colocar`:s+Ho(r)}</p>
          ${Kt(o.tipo)?`<p class="lugarCuenca">`+Xe[o.tipo].lugar+`</p>`:``}
          <div class="pieMeta"><strong>+${At(o)} pts</strong>${c}</div>`,Hn(a.querySelector(`canvas`),o,e.zona),a.querySelector(`#volverAlMapa`)?.addEventListener(`click`,()=>n.close()),t&&a.querySelector(`#verHueco`)?.addEventListener(`click`,()=>{n.close(),e.mostrarHueco({pieza:t.pieza,celda:t.celda,giroDeReto:t.giro,completa:!0,vecinas:[]})})}else{let t=s.inicioPueblo||Io(s,e.previa)?null:Mo(e.partida,s);a.innerHTML=Is(e,s,t),Cs(a.querySelector(`canvas`),s,e.zona,e.partida.actualizada),a.querySelector(`#volverAlMapa`)?.addEventListener(`click`,()=>n.close()),t&&a.querySelector(`#verHueco`)?.addEventListener(`click`,()=>f(s.r,t));for(let e of a.querySelectorAll(`[data-region]`))e.onclick=()=>p(Number(e.dataset.region))}}else if(y){i.textContent=`Practicar`;let t=Es(e.partida).map(t=>{let i=document.createElement(`button`);return i.textContent=t,i.onclick=()=>{for(let e of r.children)e.setAttribute(`aria-pressed`,String(e===i));ks(a,e.zona,e.partida,t),n.scrollTop=0},i});r.replaceChildren(...t),t[0].click()}else if(h===`datos`)i.textContent=e.campana?`Bitácora`:e.partida.fin?`Resultados`:`Mi partida`,a.innerHTML=Bs(e);else if(i.textContent=v?`Tu mapa`:`Puntaje`,a.innerHTML=v?zs(e):Rs(e),v){e.campana&&(js(`otra`).textContent=(e.campana.lugar===e.campana.proxima.lugar?`Otro mapa en `:`Seguir a `)+e.campana.proxima.lugar,js(`repetir`).textContent=`Repetir como práctica`),js(`verGanados`).onclick=()=>m(`libreta`);let t=js(`fotoFinal`);t.onclick=e.ampliar;let r=t.querySelector(`img`);requestAnimationFrame(()=>requestAnimationFrame(()=>{r.isConnected&&n.open&&!a.hidden&&(r.src=e.foto(),r.hidden=!1)}))}else js(`practicar`).onclick=()=>m(`practica`);n.open||n.showModal(),(g?a.querySelector(`.estadoObjetivos [aria-pressed="true"]`):y?r.querySelector(`[aria-pressed="true"]`):i)?.focus({preventScroll:!0}),n.scrollTop=0}t===`objetivo`?e.abrirRuta!==void 0&&!e.partida.fin?u(e.abrirRuta):m(`libreta`):m(t)}var Us=`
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
`,Ws=class{material=new Bt({vertexColors:!0,side:2});reloj={value:0};visibles=new Set;ultimo=-1/0;constructor(){this.material.onBeforeCompile=e=>{e.uniforms.tiempoLago=this.reloj,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float calado; varying vec4 vLago;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          vLago = vec4((modelMatrix * vec4(transformed, 1.0)).xyz, (calado - 1.0) / 254.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+Us).replace(`#include <opaque_fragment>`,`
          if (vLago.w >= 0.0) {
            vec3 sol = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.001));
            outgoingLight = superficieLago(outgoingLight, sol);
          }
          #include <opaque_fragment>`)}}incluir(e){e.material=this.material,e.layers.enable(1),e.onBeforeRender=()=>this.visibles.add(e)}cuadro(e,t){this.visibles.clear(),this.avanzar(e,t)}avanzar(e,t){t||(this.reloj.value+=Math.max(0,Math.min(120,e-this.ultimo))*.001),this.ultimo=e}animar(e,t,n,r){if(!this.visibles.size||e-this.ultimo<1e3/16)return;this.avanzar(e,!1);let i=r.layers.mask,a=t.autoClear,o=n.matrixWorldAutoUpdate;try{r.layers.set(1),t.autoClear=n.matrixWorldAutoUpdate=!1;for(let{geometry:e}of this.visibles)e.setDrawRange(e.userData.inicioAgua,1/0);t.render(n,r)}finally{for(let{geometry:e}of this.visibles)e.setDrawRange(0,1/0);r.layers.mask=i,t.autoClear=a,n.matrixWorldAutoUpdate=o}}},Gs=e=>kn(e,0,1),Ks=2*Math.PI,qs=(e,t)=>.56+.28*Math.sin(e*.78-t)+.16*Math.cos(e*1.63-t*2);function Js(e){let t=document.createElement(`canvas`);t.width=t.height=32;let n=t.getContext(`2d`),r=n.createRadialGradient(16,16,0,16,16,16),i=e?`187,200,230`:`255,249,233`;return r.addColorStop(0,`rgba(`+i+`,1)`),r.addColorStop(.49,`rgba(`+i+`,0.63)`),r.addColorStop(1,`rgba(`+i+`,0)`),n.fillStyle=r,n.fillRect(0,0,32,32),t}var Ys=class{copas=[];bocas=[];hogares=[];hojas=[];plumas=[];pendiente=!0;inicio=-1/0;sync(e,t){this.pendiente=!0,this.bocas=e,this.copas=[];for(let e of t.children){let t=e.children.at(-1);if(!(t instanceof Te))continue;let{rodales:n,arboles:r}=t.geometry.userData,i=n?.findIndex(e=>e.especie===`lenga`||e.especie===`nire`);if(i===void 0||i<0||!r?.[i])continue;let a=r[i];this.copas.push(new W(a.x,a.y+(n[i].especie===`lenga`?.95:.65),a.z).add(e.position))}}invalidar(){this.pendiente=!0}encuadrar(e){this.pendiente=!1;let t=e.focal/e.distance,{left:n,right:r,top:i,bottom:a}=e.area,o=(e,t,o=0)=>e>n-o&&t>i-o&&e<r+o&&t<a+o;if(this.hogares.length=this.hojas.length=0,!(t<10)){if(t>15)for(let t of this.bocas){let n=e.project(t);if(!n.visible||!o(n.x,n.y,16))continue;let r=e.focal/t.distanceTo(e.cam.position);if(!(r<12||this.hogares.some(e=>(n.x-e.x)**2+(n.y-e.y)**2<Math.max(46,1.46*r)**2))&&(this.hogares.push({x:n.x,y:n.y,fase:t.x*2.33+t.z*3.17,escala:r}),this.hogares.length>=14))break}if(t>24&&e.tilt>.46)for(let t of this.copas){let n=e.project(t);if(n.visible&&o(n.x,n.y,-10)&&this.hojas.push(t),this.hojas.length===6)break}}}draw(e,t,n,r,i,a,o){if(o){this.inicio=n;return}if(this.pendiente&&this.encuadrar(t),!this.hogares.length&&!this.hojas.length)return;let s=Gs((n-this.inicio)*1.9),c=t.focal/t.distance;if(e.save(),this.hogares.length){let a=this.plumas[Number(r)]??=Js(r),o=Math.cos(t.yaw)-.24*Math.sin(t.yaw),c=(Math.sin(t.yaw)+.24*Math.cos(t.yaw))*Math.sin(t.tilt),l=Math.cos(t.tilt);for(let t of this.hogares){let r=qs(n,t.fase*.14),u=s*(i?.36:.24)*Gs((t.escala-12)/25)*(.63+.37*Math.sin(n*.7+t.fase));for(let i=0;i<5;i++){let s=n*.29+t.fase+i/5,d=s-Math.floor(s),f=d*d*(.25+.59*r)+.046*d*Math.sin(n+t.fase-d*6),p=t.x+f*o*t.escala,m=t.y+(f*c-d*l*.96)*t.escala,h=(.053+.15*d)*t.escala;e.globalAlpha=u*(1-d)*Gs(d*9),e.drawImage(a,p-h,m-h,2*h,2*h)}}}if(this.hojas.length&&!i&&!r&&n%17<4.2){let r=this.hojas[Math.floor(n/17)%this.hojas.length],i=new W;for(let o=0;o<3;o++){let l=(n%17-o*.43)/3.3;if(l<=0||l>=1)continue;let u=8*l+o*1.9,d=t.project(i.set(r.x+1.39*l+.14*Math.sin(u),r.y+.16+.27*Math.sin(u)-.54*l,r.z+.32*l+.17*Math.cos(u))),f=kn(.031*c,1.2,4);e.fillStyle=a?o?`#ffbd50`:`#ed722b`:o?`#e4d36c`:`#bedd72`,e.globalAlpha=.86*s*Math.sin(l*Math.PI),e.beginPath(),e.ellipse(d.x,d.y,f,f*(.18+.29*Math.abs(Math.sin(u*1.8))),u*1.3,0,Ks),e.fill()}}e.restore()}},Xs=e=>{let t=Tt(e?.def);return t===`lago`||t===`pradera`||t===`turbal`};function Zs(e,t,n,r,i,a){let o=.11+.72*r*Math.sin(n)+t*i,s=-.08+r*Math.sin(n-.72)+t*i,c=.48*Math.sin(t*a-o),l=c+.52*Math.sin(t*a-s),u=c*.4+l*.6,d=.095*r*(1-Math.sin(n-.72));e.fillStyle=`#263038`,e.beginPath(),e.moveTo(-.18,0),e.quadraticCurveTo(-.26,c,-.29-d,u),e.lineTo(-.31-d,(u+l)/2),e.lineTo(-.22-d,u),e.lineTo(-.23-d,l*.96),e.lineTo(-.15-d,u),e.lineTo(-.13-d,l),e.quadraticCurveTo(.16,c,.15,0),e.fill(),e.fillStyle=t<0?`#a7a9a2`:`#818c8d`,e.beginPath(),e.moveTo(-.14,0),e.lineTo(-.13,c),e.lineTo(-.04-d*.4,u),e.quadraticCurveTo(.12,c,.15,0),e.fill()}function Qs(e,t,n,r){let i=t*(16+.42*n)+n*2.2,a=kn(.46+1.26*Math.cos(t*1.9+n*.81),0,1),o=.12*Math.sin(t*1.16+n*.25);Zs(e,-1,i,a,o,r),e.fillStyle=`#904737`,e.beginPath(),e.moveTo(-.25,0),e.lineTo(-.64,.07),e.lineTo(-.67,.02),e.lineTo(-.24,-.04),e.fill(),e.fillStyle=`#252e35`,e.beginPath(),e.moveTo(-.42,-.06),e.quadraticCurveTo(.14,-.18,.24,0),e.quadraticCurveTo(.12,.18,-.42,.06),e.lineTo(-.37,0),e.fill(),e.fillStyle=`#eed196`,e.beginPath(),e.moveTo(.07,-.1),e.quadraticCurveTo(.29,-.05,.42,-.12),e.quadraticCurveTo(.56,-.16,.55,-.01),e.quadraticCurveTo(.35,0,.22,.08),e.lineTo(.07,.07),e.fill(),e.fillStyle=`#262930`,e.beginPath(),e.moveTo(.46,-.07),e.quadraticCurveTo(.76,-.12,.87,.13),e.quadraticCurveTo(.68,-.02,.46,.02),e.fill(),Zs(e,1,i,a,o,r)}function $s(e,t,n){let{left:r,right:i,top:a,bottom:o}=t.area,s=1/0,c;for(let n of e.cells.values()){if(!Xs(n))continue;let{x:e,y:l,visible:u}=t.project(Pn(n.cell));if(!u||e<r||e>i||l<a||l>o)continue;let d=(e-(i+r)/2)**2+(l-(o+a)/2)**2;d<s&&(s=d,c=n)}if(!c)return;let l=Pn(c.cell,2.25),u=t.focal/l.distanceTo(t.cam.position),d=n%2?-1:1,f=t.yaw+.22*Math.cos(n*2.2),p=new W(Math.cos(f)*d,0,-Math.sin(f)*d);return{centro:l,frente:p,lado:new W(-p.z,0,p.x),cell:c.cell,ancho:(i-r)/u,envergadura:kn(.52*u,12,i-r<600?24:34)/u}}var ec=class{board;pasada=-1;ruta;pausa=-1/0;pos=new W;sync(e){this.board=e,this.ruta&&!Xs(e.get(this.ruta.cell))&&(this.ruta=void 0)}draw(e,t,n,r){if(!r||!this.board){this.pausa=n;return}let i=(n-18)%76;if(i<0||i>=8||t.focal/t.distance<6)return;let a=Math.floor((n-18)/76);if(a!==this.pasada&&(this.pasada=a,this.ruta=$s(this.board,t,a)),!this.ruta)return;let{centro:o,frente:s,lado:c,ancho:l,envergadura:u}=this.ruta,d=.93*kn(Math.min(i,8-i,n-this.pausa)*1.6,0,1),f=1+(a+1)%3;for(let n=f-1;n>=0;n--){let r=i-4-n*.13,a=n?(.49+.88*n)*u:0,f=(n===0?0:n===1?1.11:-1.02)*u,p=this.pos.copy(o).addScaledVector(s,r*l*.15-a).addScaledVector(c,f+l*.026*Math.sin(r*.87));p.y+=u*(.24*Math.sin(r*1.25)-n*.08);let m=t.project(p);if(!m.visible)continue;let h=p.distanceTo(t.cam.position),g=Math.asin(kn((t.cam.position.y-p.y)/h,-1,1)),_=Math.min(18,u*t.focal/(2*h)),v=t.project(p.add(s).addScaledVector(c,.15*Math.cos(r*.87))),y=v.x-m.x,b=v.y-m.y;e.save(),e.globalAlpha=d,e.translate(m.x,m.y),e.rotate(Math.atan2(b,y)),e.scale(_,y<0?-_:_),Qs(e,i,n,g),e.restore()}}},tc=e=>M(e.q,e.r,2),nc=.12,rc=3.2,ic=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),ac=(e,t,n)=>({x:e.x+(t.x-e.x)*n,z:e.z+(t.z-e.z)*n});function oc(e,t){let n=e.map(tc),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[e,t]of n)r=Math.min(r,e-2.4),i=Math.max(i,e+2.4),a=Math.min(a,t-2.4),o=Math.max(o,t+2.4);let s=Math.ceil((i-r)/nc),c=Math.ceil((o-a)/nc);if(s*c>15e5)return;let l=new Uint8Array(s*c),u=e=>Math.round((e-r)/nc),d=e=>Math.round((e-a)/nc);for(let[e,t]of n)for(let n=d(t-2);n<=d(t+2);n++){let i=Math.min(bn,2*bn-Math.sqrt(3)*Math.abs(a+n*nc-t));i>0&&l.fill(255,n*s+Math.ceil((e-i-r)/nc),n*s+Math.floor((e+i-r)/nc)+1)}for(let e of t){let{x:t,z:n}=e.position,r=e.geometry.getAttribute(`position`).array;for(let e=0;e<r.length;e+=9){if(Math.max(r[e+1],r[e+4],r[e+7])<=-.26+.018)continue;let i=Math.max(0,u(t+Math.min(r[e],r[e+3],r[e+6]))),a=Math.min(s-1,u(t+Math.max(r[e],r[e+3],r[e+6])));if(a<i)continue;let o=Math.max(0,d(n+Math.min(r[e+2],r[e+5],r[e+8]))),f=Math.min(c-1,d(n+Math.max(r[e+2],r[e+5],r[e+8])));for(let e=o;e<=f;e++)l.fill(0,e*s+i,e*s+a+1)}}for(let e=s;e<l.length;e++)l[e]&&(l[e]=Math.min(l[e],l[e-1]+3,l[e-s]+3,l[e-s-1]+4,l[e-s+1]+4));for(let e=l.length-s-1;e>=0;e--)l[e]&&(l[e]=Math.min(l[e],l[e+1]+3,l[e+s]+3,l[e+s-1]+4,l[e+s+1]+4));let f=e=>({x:r+e%s*nc,z:a+Math.floor(e/s)*nc}),p=e=>l[d(e.z)*s+u(e.x)],m=new Int32Array(l.length),h=new Int32Array(l.length),g=[1,s,-1,-s,s+1,s-1,-s+1,-s-1];function _(e,t,n,r=20){let[i,a]=tc(e),[o,c]=tc(t),v=0;h.fill(-1);for(let e=d(a-1.5);e<=d(a+1.5);e++)for(let t=u(i-1.5);t<=u(i+1.5);t++){let n=e*s+t;l[n]>=r&&ic(f(n),{x:i,z:a})<1.5&&(m[v++]=n,h[n]=n)}for(let e=0;e<v;e++){let t=m[e];if(l[t]>=r&&Math.abs(t%s-u(o))<=13&&ic(f(t),{x:o,z:c})<1.5){let e=[f(t)];for(;h[t]!==t;)t=h[t],e.push(f(t));let r=sc(e.reverse(),e=>p(e)>=n,nc*(n/Math.sqrt(10)-1.65));return r.escala=cc(r,p),r}for(let e of g){let r=t+e;l[r]>=n&&h[r]<0&&(h[r]=t,m[v++]=r)}}if(r>n)return _(e,t,n,n)}return _}function sc(e,t,n){let r=[e[0]];for(let n=0;n<e.length-1;){let i=Math.min(e.length-1,n+48);for(;i>n+1;i--){let r=4*(i-n),a=1;for(;a<r&&t(ac(e[n],e[i],a/r));)a++;if(a===r)break}let a=Math.ceil(ic(e[n],e[i])/(nc*.4));for(let t=1;t<=a;t++)r.push(ac(e[n],e[i],t/a));n=i}for(let e=0;e<32;e++)for(let e=1;e<r.length-1;e++){let n=ac(r[e-1],r[e+1],.5);t(n)&&(r[e]=n)}let i=[0];for(let e=1;e<r.length;e++)i.push(i[e-1]+ic(r[e-1],r[e]));let a=i[i.length-1],o=Math.ceil(a/.04),s=[],c=1;for(let e=0;e<o;e++){let t=e*a/o;for(;i[c]<=t;)c++;s.push(ac(r[c-1],r[c],(t-i[c-1])/(i[c]-i[c-1])))}return s.push(r[r.length-1]),{puntos:s,paso:a/o,largo:a,radio:n,escala:n}}function cc(e,t){let n=e=>nc*(t(e)/Math.sqrt(10)-1.65),r=Math.min(.56,n(e.puntos[0]),n(e.puntos[e.puntos.length-1])),i={x:0,z:0},a={x:0,z:0},o={x:0,z:0};for(let t=0;t<e.puntos.length&&r>e.radio;t++){let s=e.puntos[t];pc(e,t*e.paso-.34,i),pc(e,t*e.paso+.34,a);let c=ic(i,a),l=(a.x-i.x)/c,u=(a.z-i.z)/c;for(let e=-10;e<=10;e++)if(o.x=s.x+l*r*e/10,o.z=s.z+u*r*e/10,n(o)<r*.37){r-=.04,t--;break}}return Math.max(e.radio,r)}function lc(t,n,r){let i=[];for(let[r,a]of n)a>=0&&i.push(e(t.cells.get(r).cell,a));let a=new Set;for(let e of i){if(a.has(G(e)))continue;let n=[e];a.add(G(e));for(let e of n)for(let r of pt(e))!a.has(G(r))&&t.get(r)?.def.kind===`lago`&&(a.add(G(r)),n.push(r));if(n.length<16)continue;let o=new Set(n.map(G)),s=i.filter(e=>o.has(G(e))),c=s.flatMap((e,t)=>s.slice(t+1).map(t=>({a:e,b:t,d:B(e,t)}))).filter(({d:e})=>e>=3).sort((e,t)=>t.d-e.d);if(!c.length)continue;let l=oc(n,r);if(l)for(let e of[18,15,12,10])for(let{a:t,b:n}of c){let r=t.q>n.q||t.q===n.q&&t.r>n.r,i=r?l(n,t,e):l(t,n,e);if(i)return r&&i.puntos.reverse(),i}}}function uc(){let e=new P,t=16773583,n=11426346,r=1129288,i=15025184,a=[[0,.98],[.28,.57],[.34,.19],[.33,-.61],[.23,-.88],[-.23,-.88],[-.33,-.61],[-.34,.19],[-.28,.57]],o=(t,n,r)=>{let[i,o]=a[t%a.length];return e.punto(r*i,n,r*o)};for(let r=0;r<a.length;r++)e.cara(i,o(r,-.06,.84),o(r,.11,.94),o(r+1,.11,.94),o(r+1,-.06,.84)),e.cara(t,o(r,.11,.94),o(r,.24,1),o(r+1,.24,1),o(r+1,.11,.94)),e.cara(n,o(r,.24,1),[0,.24,0],o(r+1,.24,1));e.caja(r,0,.365,-.08,.49,.25,1.2),e.caja(t,0,.27,-.08,.52,.07,1.22);for(let n=0;n<=5;n++)e.caja(t,0,.381,-.68+.24*n,.51,.2,.03);e.caja(t,0,.48,-.08,.57,.074,1.32),e.caja(2454657,0,.605,.235,.38,.18,.355),e.caja(t,0,.703,.235,.46,.06,.45),e.caja(16492315,0,.65,-.185,.16,.27,.19),e.caja(r,0,.795,-.185,.17,.075,.2);for(let t of[-.17,.17])e.caja(i,t,.566,-.45,.125,.11,.3);return e.caja(n,0,.46,-.78,.025,.48,.025),e.cara(i,[0,.7,-.78],[0,.57,-.78],[.07,.61,-.99]),new Te(e.terminar(),new Bt({vertexColors:!0,side:2}))}var dc=12;function fc(){let e=new $e;e.setAttribute(`position`,new Se(new Float32Array(156),3));let t=[];for(let e=0;e<48;e+=2)t.push(e,e+1,e+4,e+1,e+5,e+4);e.setIndex(t);let n=new Te(e,new je({color:12910584,side:2,transparent:!0,opacity:.78,depthWrite:!1}));return n.frustumCulled=!1,n}function pc(e,t,n){let r=Math.max(0,Math.min(e.puntos.length-1,t/e.paso)),i=Math.min(Math.floor(r),e.puntos.length-2),a=e.puntos[i],o=e.puntos[i+1];n.x=a.x+(o.x-a.x)*(r-i),n.z=a.z+(o.z-a.z)*(r-i)}var mc=class{grupo=new o;barco=uc();estela=fc();ruta;firma=``;ultimo=-1/0;reloj=0;p={x:0,z:0};a={x:0,z:0};b={x:0,z:0};constructor(){this.grupo.visible=!1,this.grupo.add(this.barco,this.estela)}sync(e,t,n){let r=[];if(e.cells.size>=18&&t.size>=2)for(let t of n){let n=e.get(t.userData.cell)?.def.kind;(n===`lago`||n===`linde`)&&r.push(t)}let i=r.map(e=>e.geometry.id).join(`,`);if(this.firma===i)return;this.firma=i;let a=this.ruta;this.ruta=i?lc(e,t,r):void 0,this.grupo.visible=!!this.ruta,this.ruta&&(this.barco.scale.setScalar(this.ruta.escala),a?(Math.abs(this.ruta.largo-a.largo)>.05||ic(this.ruta.puntos[0],a.puntos[0])>.1)&&this.reubicar(this.ruta):this.reloj=this.ruta.largo*.38,this.dibujar(this.ruta))}reubicar(e){let t=0,n=1/0;for(let r=0;r<e.puntos.length;r++){let i=ic(this.barco.position,e.puntos[r]);i<n&&(n=i,t=r*e.paso)}let r=Math.cos(this.rumbo(e,t,.34)-this.barco.rotation.y)<0,i=Math.max(0,Math.min(e.largo,r?e.largo-t:t)),a=i<.5?Math.sqrt(2*i):i>e.largo-.5?e.largo+1-Math.sqrt(2*(e.largo-i)):i+.5;this.reloj=a+(r?e.largo+1+rc:0)}get posicion(){return this.grupo.visible?this.barco.position:void 0}tick(e,t){return!this.ruta||t||e-this.ultimo<50?!1:(this.reloj+=Math.min(.1,(e-this.ultimo)/1e3),this.ultimo=e,this.dibujar(this.ruta),!0)}rumbo(e,t,n){return pc(e,t-n,this.a),pc(e,t+n,this.b),Math.atan2(this.b.x-this.a.x,this.b.z-this.a.z)}dibujar(e){let t=e.largo+1,n=t+rc,r=this.reloj%n,i=this.reloj%(n*2)<n,a=Math.max(0,Math.min(r,1,t-r)),o=r<1?r*r/2:r<t-1?r-.5:e.largo-a*a/2,s=Math.max(0,(r-t)/rc),c=i?o:e.largo-o;pc(e,c,this.p),this.barco.position.set(this.p.x,cr+.008*Math.sin(this.reloj*3),this.p.z);let l=this.rumbo(e,c,.34)+(i?0:Math.PI)+Math.PI*s*s*(3-2*s);if(this.barco.rotation.set(0,l,.023*Math.sin(this.reloj*2.3),`YXZ`),this.estela.visible=a>.1,!this.estela.visible)return;this.estela.material.opacity=.79*a;let u=this.estela.geometry.getAttribute(`position`);for(let t=0;t<=dc;t++){let n=t/dc,r=c+(i?-1:1)*e.radio*(.15+n*2.85)*a;pc(e,r,this.p);let o=this.rumbo(e,r,.18);for(let r=0;r<4;r++){let i=(r%2?.135:-.05)*(1-n),a=(r<2?-1:1)*e.radio*(.32+.57*n+i);u.setXYZ(4*t+r,this.p.x+Math.cos(o)*a,cr+.021,this.p.z-Math.sin(o)*a)}}u.needsUpdate=!0}},hc=new WeakMap,gc=new H(16760403),_c=e=>Math.max(0,Math.min(1,e));function vc(e,t){let n=e.geometry,r=n.getAttribute(`position`),i=n.getAttribute(`normal`),a=!!n.index,o=t.slice(),s=[],c=e.matrixWorld.elements;for(let n=0;n<r.count;n++){let l=n*3,u=t[l],d=t[l+1],f=t[l+2];if(u>2||Math.abs(u-gc.r)+Math.abs(d-gc.g)+Math.abs(f-gc.b)<1e-4){s.push(l);continue}let p=i.getY(n),m=e.userData.casa&&p<0&&p>-.98?-p:p,h=r.getY(n);if(m<.12||h<-.03)continue;let g=r.getX(n)+c[12],_=r.getZ(n)+c[14],v=N(g*1.18,_*1.18,611)-.5,y;if(a){let e=N(g*5,_*5,994)-.5,t=_c((h-.2)*1.15),n=_c((u/(d+.001)-.95)*3.5)*(1-t),r=_c((m-.27+t*.24)*1.8);y=_c(.73+v*.76+e*.18+t*.21)*r*(1-.79*n),h>.8&&f>.55&&(y*=.26)}else if(!e.userData.casa&&d>u*1.2&&d>f*1.13){let e=n-n%3;y=(.04+.52*_c((h-Math.min(r.getY(e),r.getY(e+1),r.getY(e+2))-.035)*4.2)+.2*m)*(.83+.43*v)}else y=_c((m-.18)*1.85)*(.55+v*.34+i.getX(n)*.16)*(h<.17?.48:1);let b=.87+m*.1+v*.12;o[l]+=(.73*b-u)*y,o[l+1]+=(.84*b-d)*y,o[l+2]+=(.98*b-f)*y}return{base:t,nieve:o,vidrios:s}}function yc(e,t){e.traverse(e=>{if(!(e instanceof Te))return;let n=e.geometry,r=n.getAttribute(`color`);if(!(r instanceof Jt)||!(r.array instanceof Float32Array)||r.itemSize!==3)return;let i=hc.get(n),a=t&&!e.userData.agua&&!n.userData.ribera;if(!i||r.array!==i.base&&r.array!==i.nieve){if(!a||!n.hasAttribute(`normal`)||!n.hasAttribute(`position`))return;i=vc(e,r.array),hc.set(n,i)}let o=a?i.nieve:i.base;if(r.array!==o){for(let e of i.vidrios)o[e]=r.array[e],o[e+1]=r.array[e+1],o[e+2]=r.array[e+2];r.array=o,r.needsUpdate=!0}})}var bc=R(5289),xc=Array.from({length:120},()=>({x:bc(),y:bc(),fase:bc()*Math.PI*2,velocidad:.74+bc()*.56}));function Sc(e,t,n,r){if(n<=0||r<=0)return;let i=Math.min(xc.length,Math.max(30,Math.round(n*r/6500)));e.save();for(let a=0;a<3;a++){e.beginPath(),e.fillStyle=a===0?`rgba(255,255,255,.42)`:a===1?`rgba(255,255,255,.69)`:`rgba(255,255,255,.53)`;for(let o=a;o<i;o+=3){let i=xc[o],s=t*i.velocidad,c=(.65+a*.55)*i.velocidad,l=(i.x*(n+40)+s*(4+a*2)+12*Math.sin(s*.64+i.fase))%(n+40)-20,u=(i.y*(r+10)+s*(14+a*11))%(r+10)-5;e.moveTo(l+c,u),e.arc(l,u,c,0,Math.PI*2)}e.fill()}e.restore()}var Cc=new Uint8ClampedArray(4097),wc=new H;for(let e=0;e<Cc.length;e++)Cc[e]=255*wc.setRGB(e/4096,0,0).convertLinearToSRGB().r;var Tc=e=>Cc[Math.min(4096,Math.max(0,e*4096|0))],Ec=new Float32Array(16384);for(let e=0;e<Ec.length;e++){let t=Math.imul(e^7351,2146121005);Ec[e]=(Math.imul(t^t>>>15,2221713035)>>>0)/4294967296}function Dc(e,t){let n=Math.floor(e),r=Math.floor(t),i=n&127,a=n+1&127,o=(r&127)*128,s=(r+1&127)*128,c=e-n,l=t-r;return(Ec[o+i]*(1-c)+Ec[o+a]*c)*(1-l)+(Ec[s+i]*(1-c)+Ec[s+a]*c)*l}var Oc={deep:new H(.012,.155,.29),shallow:new H(.014,.425,.491),sky:new H(.64,.86,.85)},kc=class{shadowMap={needsUpdate:!0};domElement;ctx;ratio=1;image;depth=new Float32Array;scratch=new Float32Array;frustum=new _;projection=new k;shadowProjection=new k;viewToShadow=new k;shadows=new Float32Array;shadowSize=0;bias=0;contrast=1;sunDirection=new W;skyDirection=new W;sunColor=new H;sky=new H;ground=new H;shadowLight;origin=new W;ab=new W;ac=new W;rayX=0;rayY=0;offsetX=0;offsetY=0;near=0;far=0;constructor(e){this.domElement=e,this.ctx=e.getContext(`2d`,{alpha:!0})}setPixelRatio(e){this.ratio=e}setSize(e,t){let n=Math.max(1,Math.round(e*this.ratio)),r=Math.max(1,Math.round(t*this.ratio));(this.image?.width!==n||this.image.height!==r)&&(this.domElement.width=n,this.domElement.height=r,this.image=this.ctx.createImageData(n,r),this.depth=new Float32Array(n*r))}render(e,t){let n=this.image;if(!n)return;e.updateMatrixWorld(),t.updateWorldMatrix(!0,!1);let r=[],i;if(this.sky.setHex(0),this.ground.setHex(0),e.traverseVisible(e=>{t.layers.test(e.layers)&&(e instanceof Te?r.push(e):e instanceof ye?i=e:e instanceof oe&&(this.skyDirection.setFromMatrixPosition(e.matrixWorld).normalize(),this.sky.copy(e.color).multiplyScalar(e.intensity/Math.PI),this.ground.copy(e.groundColor).multiplyScalar(e.intensity/Math.PI)))}),i?(i.target.updateWorldMatrix(!0,!1),this.sunDirection.setFromMatrixPosition(i.matrixWorld).sub(new W().setFromMatrixPosition(i.target.matrixWorld)).normalize(),this.sunColor.copy(i.color).multiplyScalar(i.intensity/Math.PI)):this.sunColor.setHex(0),i?.castShadow&&(this.shadowMap.needsUpdate||this.shadowLight!==i)){let e=i.shadow;e.updateMatrices(i);let t=e.camera;this.shadowProjection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.shadowProjection);let n=this.shadowSize=Math.min(1536,e.mapSize.x);this.shadows.length!==n*n&&(this.shadows=new Float32Array(n*n)),this.shadows.fill(2);let a=(t.right-t.left)/n;this.bias=2*(Math.max(a*.75,e.normalBias)/(t.far-t.near)-e.bias),this.contrast=e.intensity;for(let e of r)e.castShadow&&(!e.frustumCulled||this.frustum.intersectsObject(e))&&this.draw(e,this.shadowProjection,n,n,this.shadows);this.shadowMap.needsUpdate=!1}this.shadowLight=i?.castShadow?i:void 0;let{width:a,height:o,data:s}=n,c=t.projectionMatrix.elements;this.rayX=2/(a*c[0]),this.rayY=-2/(o*c[5]),this.offsetX=(1/a-1+c[8])/c[0],this.offsetY=(1-1/o+c[9])/c[5],this.near=-1/t.near,this.far=-1/t.far,this.viewToShadow.multiplyMatrices(this.shadowProjection,t.matrixWorld),this.projection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projection),s.fill(0),this.depth.fill(0);let l=[];for(let e of r){if(e.frustumCulled&&!this.frustum.intersectsObject(e))continue;let n=e.geometry.boundingSphere?.center,r=(n?this.origin.copy(n):this.origin.set(0,0,0)).applyMatrix4(e.matrixWorld).applyMatrix4(t.matrixWorldInverse).z,i=!Array.isArray(e.material)&&e.material.transparent;l.push({mesh:e,distance:i?t.far+r:-r-t.far})}l.sort((e,t)=>e.mesh.renderOrder-t.mesh.renderOrder||e.distance-t.distance);for(let{mesh:e}of l)this.draw(e,this.projection,a,o,this.depth,s);this.ctx.putImageData(n,0,0)}visibility(e,t,n){let r=this.viewToShadow.elements,i=this.rayX*e+this.offsetX,a=this.rayY*t+this.offsetY,o=this.shadowSize,s=((r[0]*i+r[4]*a-r[8])*n+r[12]+1)*o*.5-.5,c=(1-r[13]-(r[1]*i+r[5]*a-r[9])*n)*o*.5-.5,l=(r[2]*i+r[6]*a-r[10])*n+r[14]-this.bias;if(s<0||c<0||s>=o-1||c>=o-1||l>1||l<-1)return 1;let u=(c|0)*o+(s|0),d=s-(s|0),f=c-(c|0),p=this.shadows,m=(p[u]<l?1-d:0)+(p[u+1]<l?d:0),h=(p[u+o]<l?1-d:0)+(p[u+o+1]<l?d:0);return 1-this.contrast*(m*(1-f)+h*f)}draw(e,n,r,i,a,o){let s=e.geometry,c=e.material;if(Array.isArray(c)||!c.visible||c.opacity<=0)return;let l=c instanceof t&&s.getAttribute(`depth`),u=c instanceof Bt;if(!l&&!u&&!(c instanceof je))return;let d=l?c.userData.lake??Oc:Oc,f=c instanceof t?d.shallow:c.color,p=l?c.uniforms.time?.value??c.uniforms.t?.value??0:0,m=e.matrixWorld.elements,h=new k().multiplyMatrices(n,e.matrixWorld).elements,g=s.getAttribute(`position`).array,_=s.getAttribute(`normal`)?.array,v=c.vertexColors?s.getAttribute(`color`)?.array:null,y=g.length/3,b=s.index?.array,x=!!o&&u,S=x&&(c.flatShading||!_),C=x&&this.shadowLight&&e.receiveShadow,w=x&&!S?5:3;this.scratch.length<y*w&&(this.scratch=new Float32Array(y*w));let T=this.scratch,E=new L().getNormalMatrix(e.matrixWorld),D=E.elements,O=this.sunDirection,A=this.skyDirection;for(let e=0,t=0;e<g.length;e+=3,t+=w){let n=g[e],a=g[e+1],s=g[e+2],c=o?h[3]*n+h[7]*a+h[11]*s+h[15]:1;if(c<=0){T[t+2]=0;continue}let l=1/c;if(T[t]=((h[0]*n+h[4]*a+h[8]*s+h[12])*l+1)*r*.5,T[t+1]=(1-(h[1]*n+h[5]*a+h[9]*s+h[13])*l)*i*.5,T[t+2]=o?-l:h[2]*n+h[6]*a+h[10]*s+h[14],!x||S)continue;let u=_[e],d=_[e+1],f=_[e+2],p=D[0]*u+D[3]*d+D[6]*f,m=D[1]*u+D[4]*d+D[7]*f,v=D[2]*u+D[5]*d+D[8]*f,y=1/Math.sqrt(p*p+m*m+v*v||1);T[t+3]=(p*O.x+m*O.y+v*O.z)*y,T[t+4]=(p*A.x+m*A.y+v*A.z)*y}let j=e.matrixWorld.determinant()<0,M=Math.min(b?b.length:y,s.drawRange.start+s.drawRange.count),ee=o?this.near:-1,te=o?this.far:1;for(let e=s.drawRange.start;e<M;e+=3){let t=b?b[e]:e,n=b?b[e+1]:e+1,s=b?b[e+2]:e+2,u=t*w,h=n*w,_=s*w,y=T[u+2],D=T[h+2],k=T[_+2];if(o&&(!y||!D||!k)||Math.max(y,D,k)<ee||Math.min(y,D,k)>te)continue;let M=T[u],N=T[h],ne=T[_],re=Math.max(0,Math.ceil(Math.min(M,N,ne)-.5)),P=Math.min(r-1,Math.floor(Math.max(M,N,ne)-.5));if(re>P)continue;let ie=T[u+1],ae=T[h+1],F=T[_+1],oe=Math.max(0,Math.ceil(Math.min(ie,ae,F)-.5)),se=Math.min(i-1,Math.floor(Math.max(ie,ae,F)-.5));if(oe>se)continue;let I=(ae-F)*(M-ne)+(ne-N)*(ie-F);if(Math.abs(I)<1e-7)continue;let ce=I>0!==j;if(o&&c.side!==2&&ce!==(c.side===1))continue;let le=ce?-1:1,ue=(ae-F)/I,de=(ne-N)/I,fe=(F-ie)/I,pe=(M-ne)/I,me=t*3,he=n*3,ge=s*3,_e=0,ve=0;if(S){this.origin.fromArray(g,me),this.ab.fromArray(g,he).sub(this.origin),this.ac.fromArray(g,ge).sub(this.origin);let e=this.ab.cross(this.ac).applyNormalMatrix(E);_e=e.dot(O),ve=e.dot(A)}for(let e=oe;e<=se;e++){let i=ue*(re+.5-ne)+de*(e+.5-F),b=fe*(re+.5-ne)+pe*(e+.5-F);for(let w=re;w<=P;w++,i+=ue,b+=fe){let E=1-i-b;if(i<-1e-5||b<-1e-5||E<-1e-5)continue;let O=e*r+w,A=i*y+b*D+E*k;if(A<ee||A>te||(!o||c.depthTest)&&A>=a[O]||((!o||c.depthWrite)&&(a[O]=A),!o))continue;let j=-1/A,M=-i*y*j,N=-b*D*j,ne=1-M-N,re,P,ie;if(l){let e=M*l.array[t]+N*l.array[n]+ne*l.array[s],r=M*g[me]+N*g[he]+ne*g[ge],i=M*g[me+2]+N*g[he+2]+ne*g[ge+2],a=m[0]*r+m[8]*i+m[12],o=m[2]*r+m[10]*i+m[14],c=Dc(a*5+p*.4,o*34+p*.35)*.64+Dc(a*9-p*.48,o*49-p*.8)*.36,u=Math.max(0,Math.min(1,(e-.015)/.26)),f=Math.max(0,1-e*28),h=.04+c*.09+f*c*.52+Math.max(0,c-.74)*2.7;re=d.shallow.r*(1-u)+d.deep.r*u+d.sky.r*h,P=d.shallow.g*(1-u)+d.deep.g*u+d.sky.g*h,ie=d.shallow.b*(1-u)+d.deep.b*u+d.sky.b*h}else if(re=f.r,P=f.g,ie=f.b,v&&(re*=M*v[me]+N*v[he]+ne*v[ge],P*=M*v[me+1]+N*v[he+1]+ne*v[ge+1],ie*=M*v[me+2]+N*v[he+2]+ne*v[ge+2]),x){let t=Math.max(0,le*(S?_e:M*T[u+3]+N*T[h+3]+ne*T[_+3]));C&&t>0&&(t*=this.visibility(w,e,j));let n=.5+.5*le*(S?ve:M*T[u+4]+N*T[h+4]+ne*T[_+4]);re*=this.ground.r*(1-n)+this.sky.r*n+this.sunColor.r*t,P*=this.ground.g*(1-n)+this.sky.g*n+this.sunColor.g*t,ie*=this.ground.b*(1-n)+this.sky.b*n+this.sunColor.b*t}let ae=O*4,F=c.opacity;if(F<1&&o[ae+3]){let e=(1-F)*o[ae+3]/255,t=F+e;o[ae]=(Tc(re)*F+o[ae]*e)/t,o[ae+1]=(Tc(P)*F+o[ae+1]*e)/t,o[ae+2]=(Tc(ie)*F+o[ae+2]*e)/t,o[ae+3]=255*t}else o[ae]=Tc(re),o[ae+1]=Tc(P),o[ae+2]=Tc(ie),o[ae+3]=255*F}}}}},Ac=Math.PI*2,jc=-.35,Mc=e=>e-Ac*Math.round(e/Ac),Nc=e=>Math.max(0,Math.min(1,e)),Pc=(e,t,n)=>e+(t-e)*n,Fc={tarde:{cielo:[`#ffc486`,`#ffe2a9`,`#ffdab3`,`#c3d4c6`,`#77bdc2`,`#458dad`,`#3d6796`],nubarron:`#cd8880`,nube:`#ffceb0`,borde:`#fff0c0`,halo:[`#fff8b6eb`,`#ffdb7f95`,`#ffc67339`,`#ffca8000`],lejos:`#c19796`,roca:[`#58577a`,`#766a87`,`#927e91`,`#ca8e80`,`#efac76`],nieve:[`#aea2bd`,`#d9b6b8`,`#ffd0a8`,`#ffe6bb`,`#fff8df`],bruma:`#ffcf97`,cerros:[`#958695`,`#766e80`,`#405a66`,`#233f4e`],ramas:[`#ba9990`,`#9f866f`,`#798365`,`#516951`],luz:`#ffda88`},dia:{cielo:[`#eaf5e3`,`#dcf5ed`,`#bde7ed`,`#86c9e6`,`#5db1d7`,`#398bbe`,`#2c659b`],nubarron:`#91b0cb`,nube:`#e1eff4`,borde:`#fffff6`,halo:[`#fffffbfa`,`#fffee8a6`,`#efffff47`,`#fbffff00`],lejos:`#9bbbcf`,roca:[`#405e7c`,`#567894`,`#738da1`,`#98a099`,`#b3ad9c`],nieve:[`#98b9d6`,`#bad3ed`,`#d6ecf9`,`#ebf8fe`,`#fffdf4`],bruma:`#d6f1ee`,cerros:[`#7ba2ae`,`#578897`,`#346e76`,`#1c5154`],ramas:[`#a0b6b2`,`#84a69c`,`#709481`,`#477f65`],luz:`#fff6ce`},noche:{cielo:[`#c891a8`,`#a282a9`,`#726e9f`,`#4b568f`,`#30447b`,`#192e5b`,`#0d193b`],nubarron:`#544978`,nube:`#8a83b1`,borde:`#d5bfdf`,halo:[`#fffbe5cc`,`#bfd7ff54`,`#b4cfff22`,`#c9e9ff00`],lejos:`#74759b`,roca:[`#202b4c`,`#2a3860`,`#414a72`,`#555787`,`#756993`],nieve:[`#536494`,`#7181aa`,`#92a3c4`,`#b1c6e9`,`#dcecf8`],bruma:`#a3abd4`,cerros:[`#525880`,`#343f68`,`#1f3156`,`#142341`],ramas:[`#737ba1`,`#596489`,`#394f76`,`#2c3b59`],luz:`#ffc679`}},Ic=class{az;cx;horizonte;fx;fy;radio;cy;sen;cos;constructor(e,t,n,r){e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements,a=e.projectionMatrix.elements;this.az=Math.atan2(-i[8],i[10]),this.sen=-i[9],this.cos=Math.max(1e-4,Math.hypot(i[8],i[10])),this.cx=t*(1-a[8])/2,this.cy=n*(1+a[9])/2+r,this.fx=t*a[0]/2,this.fy=n*a[5]/2,this.horizonte=this.cy+this.fy*this.sen/this.cos,this.radio=Math.atan(Math.max(this.cx,t-this.cx)/this.fx)+.055}punto(e,t){let n=e-this.az,r=Math.cos(n),i=1/Math.max(.012,r*this.cos+t*this.sen);return[this.cx+this.fx*Math.sin(n)*i,this.cy-this.fy*(t*this.cos-r*this.sen)*i]}};function Lc(e,t,n){e.beginPath();for(let[t,r]of n)e.lineTo(t,r);e.closePath(),e.fillStyle=t,e.fill()}var Rc=[[-760,80],[-610,126],[-565,110],[-540,135],[-512,145],[-493,117],[-461,98],[-440,102],[-412,86],[-392,94],[-361,72],[-343,78],[-328,93],[-319,91],[-293,116],[-287,113],[-278,136],[-266,128],[-251,149],[-245,138],[-237,158],[-230,162],[-225,145],[-219,157],[-215,175],[-210,160],[-204,164],[-199,149],[-195,156],[-189,137],[-180,133],[-171,118],[-164,120],[-154,104],[-136,98],[-126,104],[-115,97],[-96,114],[-78,129],[-70,148],[-62,146],[-59,154],[-46,156],[-40,150],[-34,149],[-27,138],[-15,143],[-9,130],[7,122],[36,94],[84,106],[144,128],[280,79]],zc=[[-745,101],[-571,122],[-460,89],[-401,103],[-356,96],[-310,82],[-289,84],[-272,73],[-254,78],[-217,70],[-192,86],[-178,90],[-164,104],[-152,111],[-130,118],[-115,133],[-103,138],[-89,139],[-74,133],[-56,130],[-43,132],[-33,143],[-19,154],[1,152],[31,143],[58,134],[88,116],[121,122],[221,93]];function Bc(e,t,n){let r=Mc(e)*1e3,i=t[t.length-1][0];if(r<t[0][0]||r>i)return n;let a=1;for(;r>t[a][0];)a++;let[o,s]=t[a-1],[c,l]=t[a],u=Nc(Math.min(r-t[0][0],i-r)/85);return Pc(n,Pc(s,l,(r-o)/(c-o))/1e3,u)}function Vc(e,t,n,r,i,a){let o=Fc[i],s=e.createLinearGradient(0,t.horizonte,0,t.horizonte-t.fy*.39),c=[0,.12,.23,.375,.51,.72,1];o.cielo.forEach((e,t)=>s.addColorStop(c[t],e)),e.fillStyle=s,e.fillRect(0,0,n,r);let l=i===`noche`;if(l){let n=R(8757);e.fillStyle=`#fdfff9`;for(let r=0;r<3810;r++){let r=Ac*n(),i=.08+n()*.55,a=n();if(Math.abs(Mc(r-t.az))>t.radio)continue;let[o,s]=t.punto(r,i);e.globalAlpha=.2+.72*a;let c=.42+a*a*1.08;e.fillRect(o,s,c,c),a>.978&&(e.globalAlpha=.35,e.fillRect(o-1.6,s+.45,4.5,.57),e.fillRect(o+.45,s-1.6,.57,4.5))}e.globalAlpha=1}let u=i===`tarde`?a===`lacar`?.138:.123:.143,[d,f]=t.punto(jc,u),p=t.fy*(l?.012:.017);if(Math.abs(Mc(jc-t.az))<t.radio+.28){let i=e.createRadialGradient(d,f,p*.7,d,f,t.fy*.218);o.halo.forEach((e,t)=>i.addColorStop([0,.16,.45,1][t],e)),e.fillStyle=i,e.fillRect(0,0,n,r),e.fillStyle=l?`#fff4cb`:`#ffffea`,e.beginPath(),e.arc(d,f,p,0,Ac),e.fill()}let m=R(a===`bariloche`?347687:79047),h=[[-.48,.178,.11,.008],[-.394,.184,.084,.004],[-.32,.102,.052,.004],[-.19,.206,.115,.006],[-.125,.21,.079,.005],[-.061,.184,.09,.012],[.013,.19,.078,.006],[-.255,.118,.082,.003]];for(let n=0;n<155;n++){let[r,i,a,s]=h[n]??[m()*Ac,.093+m()*.29,.03+m()*.12,.003+m()**2*.019];if(Math.abs(Mc(r-t.az))>t.radio+a||t.punto(r,i-s)[1]<-2*s*t.fy||n>=h.length&&Math.abs(Mc(r-jc))<a+.02&&Math.abs(i-u)<.041)continue;let c=(r,i,a,o,s,c)=>{let u=[],d=[];for(let e=-16;e<=16;e++){let s=e/16,c=(1-s*s)*(.72+.21*Math.sin(n+s*5)+.18*Math.sin(n*2.39+s*13)+.11*Math.sin(n+s*28));u.push(t.punto(r+a*s,i+o*c)),d.push(t.punto(r+a*s,i-o*c*.32))}e.globalAlpha=c*(l?.47:1),Lc(e,s,u.concat(d.reverse()))};c(r,i,a,s,o.nubarron,.37),c(r+a*.08,i+s*.35,a*.82,s*.76,o.nube,.79),c(r-a*.08,i-s*.24,a*.84,s*.25,o.borde,.85)}e.globalAlpha=1}function Hc(e,t,n,r){let i=Fc[n],a=r===`lacar`,o=Ac/2400,s=[];for(let e=Math.floor((t.az-t.radio-.09)/o);e<=Math.ceil((t.az+t.radio+.09)/o);e++){let n=e*o,r=Mc(n),i=(e,t)=>N(r*e,t,4567)-.5,c=.07+.021*Math.sin(9*n)+.018*Math.cos(23*n)+.009*Math.cos(41*n)+.007*Math.sin(87*n),l=Bc(n,a?zc:Rc,c)*.92+(i(115,1)*.009+i(414,5)*.006)*(a?.51:1),u=.023*Math.sin(27*n)+.014*Math.cos(67*n)+.003*i(177,9),d=l*(.61+.11*Math.sin(53*n)+i(90,4)*.13),f=Nc((l-(a?.097:.087)+i(80,9)*.021)*28)*(.12+.47*(i(103,8)+.5)+.41*(i(298,6)+.5)),p=[n+u,d],m=[n,l],h=[n+u*1.73,-.007],g=t.punto(n,.082+.017*Math.sin(31*n)+.006*Math.cos(101*n)+.006*i(155,2));s.push({a:n,t:l,nieve:f,lejos:g,cima:t.punto(...m),linea:m,medio:t.punto(...p),pie:t.punto(...h),ruido:i(330,13)})}for(let[e,t]of[[`medio`,5],[`pie`,10]])for(let n=0;n<s.length;n++){let r=Math.round(s[n].a/o),i=Math.round(r/t)*t-r+n;i>=0&&i<s.length&&(s[n][e]=s[i][e])}for(let e of s)e.linea=[Pc(e.cima[0],e.medio[0],e.nieve),Pc(e.cima[1],e.medio[1],e.nieve)];let c=(n,r)=>{let i=t.horizonte+3;Lc(e,r,[...n,[n[n.length-1][0],i],[n[0][0],i]])};c(s.map(e=>e.lejos),i.lejos),c(s.map(e=>e.cima),i.roca[1]);let l=(e,t)=>e[Math.round(4*Nc(t))];e.save(),e.lineJoin=`round`,e.lineWidth=.85;for(let n=1;n<s.length;n++){let r=s[n-1],a=s[n];if(Math.abs(r.a-t.az)>t.radio+.038)continue;let c=Math.tanh(18*Math.sin(r.a-jc)),u=(a.t-r.t)/o,d=(s[Math.min(n+5,s.length-1)].t-s[Math.max(n-6,0)].t)/(o*11),f=.48+c*(.19*Math.tanh(u)+.26*Math.tanh(d))+r.ruido*.55;if(Lc(e,l(i.roca,f-.08),[r.cima,a.cima,a.medio,r.medio]),Lc(e,l(i.roca,f*.66),[r.medio,a.medio,a.pie,r.pie]),r.linea[1]!==r.cima[1]||a.linea[1]!==a.cima[1]){let t=l(i.nieve,f);if(Lc(e,t,[r.cima,a.cima,a.linea,r.linea]),e.strokeStyle=t,e.stroke(),r.ruido>.09){let t=[Pc(r.cima[0],r.medio[0],.87),Pc(r.cima[1],r.medio[1],.87)];Lc(e,l(i.nieve,f-.15),[r.linea,a.linea,t])}}}e.restore();for(let n of s){if(n.t<.074||Math.abs(n.a-t.az)>t.radio+.024)continue;let r=t.fy*o,a=n.ruido>0?1:-1;for(let t=0;t<3;t++){let o=Nc(.23+.29*t+n.ruido*.37),s=Pc(n.cima[0],n.medio[0],o),c=Pc(n.cima[1],n.medio[1],o),l=Pc(n.cima[0],n.medio[0],o+.23),u=Pc(n.cima[1],n.medio[1],o+.21);e.globalAlpha=.5,Lc(e,n.nieve>o&&n.ruido>-.19?i.nieve[4]:i.roca[0],[[s,c],[s+r*.67*a,c+r*.64],[l,u]]),n.ruido>.12&&(e.globalAlpha=.38,Lc(e,i.nieve[3],[[s,c+r*.5],[l+r*.43,u],[l+r*1.2,u+r*2.1]]))}}e.globalAlpha=1;let u=e.createLinearGradient(0,t.horizonte,0,t.horizonte-.162*t.fy);u.addColorStop(0,i.bruma+`eb`),u.addColorStop(.52,i.bruma+`4a`),u.addColorStop(1,i.bruma+`00`),e.fillStyle=u,e.fillRect(0,0,t.cx*2+t.fx,t.horizonte+2)}var Uc=[[[-680,133],[-499,156],[-420,131],[-383,124],[-332,101],[-282,95],[-227,63],[-177,76],[-139,72],[-89,84],[25,119],[99,169],[322,79]],[[-591,125],[-465,149],[-415,123],[-355,90],[-320,87],[-276,56],[-232,52],[-187,35],[-114,42],[-43,73],[4,111],[56,123],[190,66]],[[-620,196],[-461,156],[-392,103],[-339,85],[-301,52],[-263,38],[-210,21],[-137,25],[-76,43],[-41,59],[22,95],[116,127],[256,51]],[[-691,93],[-520,171],[-435,111],[-398,87],[-385,66],[-345,45],[-324,32],[-280,12],[-208,8],[-120,11],[-59,25],[-35,46],[30,78],[180,83]]],Wc=[[-627,69],[-506,94],[-436,89],[-369,55],[-322,58],[-285,71],[-259,75],[-223,72],[-169,54],[-121,38],[-62,33],[10,50],[121,72]];function Gc(e,t,n){if(Math.abs(Mc(-.282-t.az))>t.radio+.08)return;let r=Fc[n],i=r.cerros[2],a=e=>t.punto(Pc(-.26,-.378,e),.079-.037*e-.0017*Math.sin(e*3*Math.PI)),o=t.fy*.0031;e.save(),e.globalAlpha=.79,e.strokeStyle=i,e.lineWidth=Math.max(.54,.17*o),e.beginPath();for(let t=0;t<=32;t++)e.lineTo(...a(t/32));e.stroke();let[s,c]=a(0);e.fillStyle=i,e.fillRect(s-o*1.57,c-o*.57,o*3.14,o*1.97),e.fillStyle=r.luz,e.fillRect(s-o*1.44,c-o*.28,o*2.88,o*.42),Lc(e,i,[[s-o*2,c-o*.52],[s,c-o*1.32],[s+o*2,c-o*.52]]);for(let t of[.12,.31,.49,.74,.91]){let[s,c]=a(t);e.fillStyle=i,e.fillRect(s-.08*o,c,.16*o,.81*o),e.fillStyle=n===`noche`?r.luz:`#a34139`,e.fillRect(s-.65*o,c+.64*o,o*1.3,o*1.15),e.fillStyle=n===`noche`?i:`#ffe7b8`,e.fillRect(s-.47*o,c+.77*o,o*.94,o*.38)}e.restore()}function Kc(e,t,n,r){if(r===`noche`)return;let i=n===`lacar`,a=i?-.231:-.14;if(!(Math.abs(Mc(a-t.az))>t.radio+.06)){e.fillStyle=Fc[r].cerros[3],e.globalAlpha=.81;for(let[n,r,o]of[[0,0,1],[.016,.008,.76],[.025,.0015,.45],[-.017,.003,.52]].slice(0,i?4:2)){let[s,c]=t.punto(a+n,(i?.125:.154)+r),l=t.fy*.0057*o;e.beginPath(),e.moveTo(s-l,c-.39*l),e.quadraticCurveTo(s-.33*l,c-.44*l,s,c-.07*l),e.quadraticCurveTo(s+.42*l,c-.61*l,s+l,c-.36*l),e.quadraticCurveTo(s+.34*l,c-.34*l,s,c+.19*l),e.quadraticCurveTo(s-.53*l,c-.29*l,s-l,c-.39*l),e.fill()}e.globalAlpha=1}}function qc(e,t,n,r){let i=Fc[n],a=r===`lacar`;for(let r=0;r<4;r++){let o=Ac/(r<2?960:2700),s=[],c=[],l=r*37+193;for(let e=Math.floor((t.az-t.radio)/o);e<=Math.ceil((t.az+t.radio)/o);e++){let n=e*o,i=Mc(n),u=(e,t)=>N(i*e,t,l),d=(.69+.19*Math.sin(15*n+4*r)+.14*Math.cos(42*n+r*2)+.067*Math.cos(97*n))*[.096,.068,.044,.024][r],f=(a?Bc(n,Uc[r],d):r===1?Bc(n,Wc,d):d)+.009*(u(81,2)-.5)+.004*(u(246,8)-.5),p=r<2?0:(3e-4+.005*u(912,1)**1.6)*(r===2?.7:1.32),m=t.punto(n,f);s.push(m),p&&s.push(t.punto(n+.54*o,f+p)),c.push({a:n,h:f,punto:m,luz:u(40,3),t:u(290,7)})}let u=t.horizonte+3;Lc(e,(a&&n!==`noche`?n===`dia`?[`#739baa`,`#578784`,`#306c62`,`#124646`]:[`#99848e`,`#737275`,`#36595c`,`#233e42`]:i.cerros)[r],[...s,[s[s.length-1][0],u],[s[0][0],u]]);let d=[];e.beginPath();for(let n=1;n<c.length;n++){let i=c[n],a=c[n-1];if(i.luz<.25)continue;let o=.011*Math.cos(44*i.a+l),s=t.punto(i.a+o,i.h*(.31+i.t*.49));if(e.moveTo(...a.punto),e.lineTo(...i.punto),e.lineTo(...s),e.closePath(),r>0&&i.t>.25)for(let n=1;n<5;n++){let a=N(Mc(i.a)*815,n,l),[s,c]=t.punto(i.a+o*a,i.h*(.97-.64*a)),u=t.fy*(57e-5+.0015*a);e.moveTo(s-u,c+u),e.lineTo(s,c-u*2.4),e.lineTo(s+u,c+u),e.closePath(),r===3&&n===1&&i.t>.66&&i.luz>.61&&d.push([s,c])}}e.globalAlpha=r>1?.25:.17,e.fillStyle=i.ramas[r],e.fill(),e.fillStyle=i.luz,e.globalAlpha=n===`noche`?.96:.38;let f=t.fy*.0019;for(let[t,n]of d)e.fillRect(t,n,f*.75,f*.47),e.fillRect(t+f*1.4,n+f*.15,f*.47,f*.32);if(e.globalAlpha=1,r<3){let n=e.createLinearGradient(0,t.horizonte,0,t.horizonte-.12*t.fy);n.addColorStop(0,i.bruma+(a?`93`:`60`)),n.addColorStop(1,i.bruma+`00`),e.fillStyle=n,e.fillRect(0,0,t.cx*2+t.fx,u)}if(r===1&&!a&&Gc(e,t,n),r===1&&Math.abs(Mc(jc-t.az))<t.radio+.12){let[r,a]=t.punto(jc,.09),o=t.fy*.16,s=e.createRadialGradient(r,a,0,r,a,o);s.addColorStop(0,i.bruma+(n===`tarde`?`ad`:`50`)),s.addColorStop(1,i.bruma+`00`),e.fillStyle=s,e.fillRect(r-o,a-o,2*o,2*o)}}}var Jc=class{cache;key=``;draw(e,t,n,r,i,a=`bariloche`,o=0){let s=new Ic(t,n,r,o);if(e.fillStyle=Fc[i].cerros[3],e.fillRect(0,Math.max(0,s.horizonte),n+1,r+1),s.horizonte<=0)return;let c=Math.min(2.5,e.getTransform().a),l=Math.min(r,s.horizonte+2),u=[n,r,c,s.az,s.cx,s.fx,s.fy,s.horizonte,s.cy].map(e=>e.toFixed(6)).join(`/`)+i+a,d=this.cache??=document.createElement(`canvas`);if(this.key!==u){let e=Math.ceil(n*c),t=Math.max(1,Math.ceil(Math.min(r,Math.max(r*.46,s.horizonte+2))*c));d.width!==e&&(d.width=e),d.height!==t&&(d.height=t);let o=d.getContext(`2d`,{alpha:!1});o.setTransform(c,0,0,c,0,0),o.save(),o.beginPath(),o.rect(0,0,n+1,l+1),o.clip(),Vc(o,s,n+1,l+1,i,a),Hc(o,s,i,a),qc(o,s,i,a),Kc(o,s,a,i),o.restore(),this.key=u}e.drawImage(d,0,0,d.width,l*c,0,0,d.width/c,l)}},Yc=2*Math.PI,Xc=()=>document.createElement(`canvas`);function Zc(e,t,n){let r=Xc(),i=R(553);r.width=r.height=174;let a=r.getContext(`2d`),o=a.createImageData(174,174);for(let e=0;e<o.data.length;e+=4){let t=i()+i()-1;o.data[e]=o.data[e+1]=o.data[e+2]=t<0?44:255,o.data[e+3]=Math.abs(t)*24}a.putImageData(o,0,0);for(let e=0;e<148;e++)a.fillStyle=e%2?`#4329120f`:`#fffcea24`,a.fillRect(i()*174,i()*174,i()**2*4+.35,i()+.3);e.fillStyle=e.createPattern(r,`repeat`),e.fillRect(0,0,t,n)}function Qc(e,t,n,r){let i=Math.max(5,Math.min(t,n)/96),a=Math.ceil(t/i)+1,o=Math.ceil(n/i)+1,s=new Float32Array(a*o);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=t/36,r=e/36;s[e*a+t]=19*w(n+.45*w(n*1.9,r*1.9,11),r+.48*w(n*1.9,r*1.9,17),132,4)}e.save();let c=Math.min(t,n),l=e.createRadialGradient(t*.5,n*.46,c*.12,t*.5,n*.46,c*.66);l.addColorStop(0,r+`00`),l.addColorStop(.58,r+`1a`),l.addColorStop(1,r+`4d`),e.lineCap=`round`,e.strokeStyle=l;for(let t=1;t<19;t++){e.beginPath(),e.lineWidth=t%4==0?1.15:.65;for(let n=0;n<o-1;n++)for(let r=0;r<a-1;r++){let o=n*a+r,c=s[o],l=s[o+1],u=s[o+a+1],d=s[o+a];if(Math.min(c,l,u,d)>=t||Math.max(c,l,u,d)<t)continue;let f=!1,p=(t,a)=>{let o=(r+t)*i,s=(n+a)*i;f?e.lineTo(o,s):e.moveTo(o,s),f=!f};c<t!=l<t&&p((t-c)/(l-c),0),l<t!=u<t&&p(1,(t-l)/(u-l)),u<t!=d<t&&p((t-d)/(u-d),1),d<t!=c<t&&p(0,(t-c)/(d-c))}e.stroke()}e.restore()}function $c(e,t,n,r,i){let a=r===`noche`,o=i===`lacar`,s=a?[`#47485a`,`#353a46`,`#282f36`,`#191f22`]:o?[`#fff0ca`,`#edd7ad`,`#dabc91`,`#c09c74`]:r===`dia`?[`#f5f2d8`,`#dce2c6`,`#b6c7a9`,`#92ab8e`]:[`#fff1ca`,`#e7dfb6`,`#c1c5a0`,`#98a27e`],c=a?`#aea782`:o?`#93632e`:`#65784f`,l=e.createLinearGradient(0,0,t*.34,n);l.addColorStop(0,s[2]),l.addColorStop(1,s[3]),e.fillStyle=l,e.fillRect(0,0,t,n),e.save(),e.scale(t,n);let u=e.createRadialGradient(.36,.35,.03,.47,.45,.63);u.addColorStop(0,s[0]),u.addColorStop(.45,s[1]+`e6`),u.addColorStop(1,s[1]+`00`),e.fillStyle=u,e.fillRect(0,0,1,1),e.restore(),Qc(e,t,n,c),Zc(e,t,n)}function el(e,t,n){let r=e.width=2048,i=e.height=384,a=e.getContext(`2d`),o=R(1224),s=t===`noche`?[`#253047`,`#293a46`,`#414754`,`#434754`,`#c0b78f`]:n===`lacar`?[`#413934`,`#814b30`,`#c28743`,`#f9c27d`,`#ffe48d`]:t===`dia`?[`#244533`,`#548049`,`#a4b952`,`#d8d889`,`#ffefb3`]:[`#294439`,`#566b38`,`#b2ad54`,`#e7ce7c`,`#ffe497`];for(let e=0;e<3;e++){let t=t=>{let n=t/r*Yc;return 60+e*35+10*Math.sin(n*3+e*3)+8*Math.cos(n*6+e*2)+Math.sin(n*14+11*e)*5};a.beginPath(),a.moveTo(0,i);for(let e=0;e<=r;e+=4)a.lineTo(e,t(e));a.lineTo(r,i);let n=a.createLinearGradient(0,58+35*e,0,104+54*e);if(n.addColorStop(0,s[e]),n.addColorStop(1,s[e+1]),a.fillStyle=n,a.fill(),e!==2)for(let n=-2;n<r+3;n+=2+o()*5){let r=t(n)+7+9*o(),i=(12+o()**2*27)*(1+e*.4),c=i*(.12+o()*.13),l=o()>.83;a.fillStyle=l?s[1]:s[0],a.beginPath(),a.moveTo(n,r-i),a.lineTo(n-c*.66,r-i*.41),a.lineTo(n-c*.44,r-i*.46),a.lineTo(n-c,r),a.lineTo(n+c,r),a.lineTo(n+c*.42,r-i*.43),a.lineTo(n+c*.71,r-i*.35),a.fill(),a.fillStyle=l?s[2]:s[1],a.beginPath(),a.moveTo(n-c,r),a.lineTo(n-c*.45,r-i*.46),a.lineTo(n-c*.64,r-i*.41),a.lineTo(n,r-i),a.lineTo(n-c*.22,r-i*.34),a.lineTo(n-c*.02,r-i*.42),a.fill()}}for(let e=0;e<5900;e++){let e=o()*r,t=120+o()**1.5*211;a.fillStyle=o()>.44?s[4]+`80`:s[2]+`83`,a.fillRect(e,t,1+o()*6,.5+o()*1.5)}let c=a.createLinearGradient(0,88,0,i);c.addColorStop(0,`#000`),c.addColorStop(.51,`#0006`),c.addColorStop(1,`#0000`),a.globalCompositeOperation=`destination-in`,a.fillStyle=c,a.fillRect(0,0,r,i),a.globalCompositeOperation=`source-over`}function tl(e,t,n,r){if(!n.length)return;e.save(),e.beginPath();for(let r of n){let n=Pn(r,-.41),i=[];for(let e=0;e<6;e++){let r=(e+.5)*Yc/6,a=n.clone();a.x+=Math.cos(r)*2,a.z+=Math.sin(r)*2,i.push(t.project(a))}if(!i.some(e=>!e.visible)){e.moveTo(i[0].x,i[0].y);for(let t of i)e.lineTo(t.x,t.y);e.closePath()}}e.lineJoin=`round`,e.fillStyle=r?`#0b0c169f`:`#44311e48`,e.fill();let i=kn(t.focal/t.distance,8,60);for(let[t,n]of[.14,.34,.62,1.02].entries())e.strokeStyle=(r?`#06070c`:`#39270d`)+[`20`,`17`,`0e`,`08`][t],e.lineWidth=n*i,e.stroke();e.restore()}var nl=class{ctx;sky=new Jc;paper=Xc();hills=Xc();palette=``;zona=`bariloche`;width=1;height=1;dirty=!1;constructor(e){this.ctx=e.getContext(`2d`)}resize(e,t){this.width=e,this.height=t;let n=Math.min(devicePixelRatio||1,2,Math.sqrt(19e5/(e*t)));for(let r of[this.ctx.canvas,this.paper])r.width=Math.ceil(e*n),r.height=Math.ceil(t*n),r.getContext(`2d`).setTransform(n,0,0,n,0,0);this.palette=``}compose(e,t,n=[],r=!1){let i=this.width,a=this.height,o=this.ctx;this.palette!==t+this.zona&&($c(this.paper.getContext(`2d`),i,a,t,this.zona),this.hills.width=1,this.palette=t+this.zona),o.drawImage(this.paper,0,0,i,a);let s=e.horizon;if(s>0){this.hills.width===1&&el(this.hills,t,this.zona),o.save(),o.beginPath(),o.rect(0,0,i,s+2),o.clip(),this.sky.draw(o,e.cam,i,a,t,this.zona),o.restore();let n=e.focal*Yc/(this.hills.width*5),r=i*(1-e.cam.projectionMatrix.elements[8])*.5,c=this.hills.width*n,l=r+e.yaw*e.focal,u=l-Math.ceil(l/c)*c,d=s-85*n;o.globalAlpha=kn(s/(a*.1),0,1);for(let e=u;e<i;e+=c)o.drawImage(this.hills,e,d,c+.3,this.hills.height*n);o.globalAlpha=1}r&&(o.save(),o.fillStyle=t===`noche`?`#90bee91c`:`#dff4ff7a`,o.fillRect(0,0,i,a),o.restore()),tl(o,e,n,t===`noche`),this.dirty=!0}draw(e,t){let n=this.dirty;return this.dirty=!1,n}},rl=Math.PI*2,il=e=>Math.max(0,Math.min(1,e)),al=e=>M(e.q,e.r,2);function ol(e){let t=[...e.cells.values()].map(e=>{let[t,n]=al(e.cell);return{x:t,z:n,monte:e.def.kind===`monte`}}),n=-1/0,r={yaw:0,x:0,z:0,ancho:0,fondo:0};for(let e=0;e<24;e++){let i=.17+e*rl/24,a=Math.cos(i),o=Math.sin(i),s=t.map(e=>a*e.x-o*e.z),c=t.map(e=>o*e.x+a*e.z),l=Math.max(...s)-Math.min(...s)+4,u=Math.max(...c)-Math.min(...c)+4,d=(Math.max(...s)+Math.min(...s))/2,f=(Math.max(...c)+Math.min(...c))/2,p=c.filter((e,n)=>t[n].monte),m=p.reduce((e,t)=>e+(f-t)/u,0)/(p.length||1)*.85-Math.abs(Math.log(l/u/1.47));m<=n||(n=m,r={yaw:i,x:a*d+o*f,z:-o*d+a*f,ancho:l,fondo:u})}return r}function sl(e,t,n,i){let{yaw:a,x:o,z:s,ancho:c,fondo:l}=ol(t),u=Math.max(.57,Math.min(.8,c/l*.5)),d=Math.max(c,l)*1.9,f=new r(24,n/i,.1,d*6);f.position.set(o+d*Math.cos(u)*Math.sin(a),.4+d*Math.sin(u),s+d*Math.cos(u)*Math.cos(a)),f.lookAt(o,.4,s),f.updateMatrixWorld(),e.updateMatrixWorld();let p=new k().multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),m=new k,h=new W,g=1/0,_=-1/0,v=1/0,y=-1/0;if(e.traverseVisible(e=>{if(!(e instanceof Te))return;let t=e.geometry.getAttribute(`position`);m.multiplyMatrices(p,e.matrixWorld);for(let e=0;e<t.count;e++)h.fromBufferAttribute(t,e).applyMatrix4(m),g=Math.min(g,h.x),_=Math.max(_,h.x),v=Math.min(v,h.y),y=Math.max(y,h.y)}),g<_&&v<y){f.zoom=Math.min(1.64/(_-g),1.17/(y-v));let e=(g+_)*f.zoom*.25,t=(v+y)*f.zoom*.25;f.setViewOffset(n,i,e*n,(-.105-t)*i,n,i)}return f}var cl=e=>e.position.y/e.zoom>112;function ll(t,n){if(cl(n)){let n=new Map;for(let{cell:r}of t.cells.values())for(let i of dl){let a=e(r,i);t.get(a)||n.set(Fe(a.q,a.r),a)}return[...n.values()]}let r=[],i=[];for(let e of[-1,1])for(let t of[-1,1]){let a=new W(e,t,.5).unproject(n).sub(n.position),o=a.multiplyScalar((-1-n.position.y)/a.y).add(n.position),s=-o.z/3;r.push(s),i.push(o.x/(2*Math.sqrt(3))-s/2)}let a=[],o=new W;for(let e=Math.floor(Math.min(...r))-1;e<=Math.ceil(Math.max(...r))+1;e++)for(let r=Math.floor(Math.min(...i))-1;r<=Math.ceil(Math.max(...i))+1;r++){if(t.cells.has(Fe(r,e)))continue;let[i,s]=M(r,e,2);o.set(i,0,s).project(n),Math.abs(o.x)<1.35&&Math.abs(o.y)<1.5&&a.push({q:r,r:e})}return a}var ul=-.47,dl=[0,1,2,3,4,5];function fl(e,t,n,r,i,a,o){let[s,c]=En(n),l=i===`agua`,u=r.def.kind===`lago`,d=l&&!u?Ln(r):void 0,f=a?11848639:9164476,p=a?9874864:8422485,m=l?u?.25:Mn(e,t,0):ar,h=l?1.38:1.06,g=N(e+s,t+c,912)*rl,_=(n,r,i)=>[e+s*(bn-n)+c*r,i,t+c*(bn-n)-s*r],v=e=>{let t=e*h,n=il(e/(l?.43:.97)),r=n*n*(3-2*n),i=Math.sin(Math.PI*e)**2*Math.sin(g+4*e)*(l?.075:.052),a=Math.sqrt(Math.max(0,1-((e-.59)/.41)**2)),o=(.33+.04*Math.sin(g+11*e))*a,s=.98*(1-t/bn)-Math.abs(i),c=Math.max(m*(1-r*.27)*il(2-2*e),o),f=l?Math.min(c,s-.027):m*(1-.16*e);return{ancho:f,perfil:(e,n=0)=>{let a=_(t,i+e,0),o=d&&r<1?zn(d,a[0],a[2]).h+.012:u?cr:.045;return a[1]=o+r*(-.44399999999999995-o)+n,a},borde:e=>_(t,i+e*Math.min(s,f+.1+.31*(1-r)),-.482)}},y=v(0);for(let e=1;e<=16;e++){let t=v(e/16),n=(e,n,r,i=r)=>o(r,y.perfil(e*y.ancho),y.perfil(n*y.ancho),t.perfil(n*t.ancho),t.perfil(e*t.ancho),i);for(let e of[-1,1]){let n=y.borde(e),r=t.borde(e),i=y.perfil(e*y.ancho),a=t.perfil(e*t.ancho),s=l?13085820:9989702;e<0?o(p,n,i,a,r,s):o(s,i,n,r,a,p)}if(l){let r=e<4?u?1212065:1080496:e<7?2200225:a?7380136:2457477;if(n(-1,-.42,f,r),n(-.42,.42,r),n(.42,1,r,f),(e===5||e===10)&&o(13037284,y.perfil(-.13,.007),y.perfil(.08,.007),t.perfil(.13,.007)),e>7&&e<13){let n=y.ancho*(g<Math.PI?-1:1),r=.068+.12*Math.abs(Math.sin(e*2.3+g));o(a?13219220:9864502,y.perfil(n-.028),y.perfil(n+.028),t.perfil(n+.04,r))}}else{n(-1,-.8,In);for(let[t,r,i]of Cn)n(t,r,i??(e<4?Sn[0]:15054710));n(.8,1,In)}y=t}if(l)return;let b=(e,t,n,r,i)=>{let a=(t,r)=>_(h+(t<2?-.023:.023),e+(t===1||t===2?n:-n),ul+r);for(let e=0;e<4;e++){let n=(e+1)%4;o(i,a(e,t),a(n,t),a(n,r),a(e,r))}o(13868903,a(0,r),a(1,r),a(2,r),a(3,r))};for(let e of[-1,1])b(e*.189,-.02,.031,.345,6636590);for(let e of[.097,.223])b(0,e,.16,e+.047,10117174);let x=(e,t)=>_(h-.025,e,ul+t);o(13536337,x(-.16,.097),x(.16,.223),x(.16,.264),x(-.16,.138))}function pl(e,t,n,r){let i=R(391);function a(t,n){let r=t+(i()-.5)*.55,a=n+(i()-.5)*.55,o=new W(2.3*r/60-1.15,1.15-2.3*a/40,.5).unproject(e).sub(e.position),s=o.multiplyScalar((ul-e.position.y)/o.y).add(e.position);return[s.x,-.5499999999999999-N(t/6,n/6,381)*1.25,s.z]}let o=new H,s=Array.from({length:61},(e,t)=>a(t,0));for(let e=1;e<=40;e++){let c=Array.from({length:61},(t,n)=>a(n,e));for(let a=0;a<60;a++){let l=.72*N(a/6,e/6,517)+.28*N(a/2,e/2,82);r(o.copy(t).lerp(n,l).multiplyScalar(.84).getHex(),s[a],c[a],c[a+1]),r(o.multiplyScalar(.96+.08*i()).getHex(),s[a],c[a+1],s[a+1])}s=c}}function ml(t,n,r,i){let a=new H(i?11255236:r===`lacar`?11707238:10990451),o=new H(i?7903145:r===`lacar`?6846032:5404247),s=[],c=[],l=new H,u=(e,t)=>{s.push(...e),c.push(l.r*t,l.g*t,l.b*t)},d=(e,t,n,r,i,a=e)=>{for(let o of i?[t,n,r,t,r,i]:[t,n,r])l.setHex(o===n||o===r?a:e),u(o,1)},f=cl(n);f&&pl(n,a,o,d);let p=f?[]:[...t.cells.values()].map(e=>al(e.cell)),m=(e,t)=>{if(f)return 0;let n=64;for(let[r,i]of p)n=Math.min(n,(e-r)**2+(t-i)**2);return il((Math.sqrt(n)-2)/6)};function h(e,t){let n=N(e*.11,t*.11,381);return ul+m(e,t)*(n*n*2.1+N(e*.36,t*.36,438)*.37)}let g=ll(t,n),_=Math.min(1,320/g.length);for(let n of g){let[s,c]=al(n),f=dl.map(r=>t.get(e(n,r))),p=new Set;for(let[e,t]of f.entries()){if(!t||!S(A(t)))continue;let n=hn(t,(e+3)%6);n&&(fl(s,c,e,t,n,i,d),p.add((e+5)%6))}let g=p.size?ul:h(s,c),v=R(Math.imul(n.q+377,56341)^Math.imul(n.r,19773)),y=f.some(e=>e?.def.kind===`lago`),b=N(s*.135,c*.135,517),x=y?.08:il((b-.28)*2.2);l.copy(a).lerp(o,y?.15:b);let C=Array.from({length:6},(e,t)=>{let[n,r]=Rn(t);return[s+n,h(s+n,c+r),c+r]}),w=.84+.16*v();for(let e=0;e<6;e++){let t=C[e],n=C[(e+1)%6];u([s,g,c],w);for(let e of[t,n])u(e,w*(.74+.19*m(e[0],e[2])))}let T=Math.round(x*(6+9*v())*_);for(let e=0;e<T;e++){let e=Math.floor(v()*6);if(p.has(e))continue;let t=C[e],n=C[(e+1)%6],o=.88*Math.sqrt(v()),d=v(),f=(e,r)=>r+o*(t[e]*d+n[e]*(1-d)-r),h=f(0,s),_=f(1,g)-.03,y=f(2,c),b=v()<.64,x=(.54+.96*v())*(.45+.55*m(h,y)),S=x*(b?.23:.37);l.setHex(b?3235404:r===`lacar`?10904381:5535821),i&&l.lerp(a,.42);let w=v()*rl;if(b)for(let e=0;e<2;e++){let t=[h+S*.13,_+x*(.72+.28*e),y],n=t=>{let n=w+t*rl/5,r=S*(1-.24*e);return[h+r*Math.cos(n),_+x*(.02+e*.34),y-r*Math.sin(n)]};for(let e=0;e<5;e++)u(n(e),.62),u(n(e+1),.62),u(t,1.48)}else{let e=[h+S*.24,_+x*.95,y],t=[h,_,y],n=e=>{let t=w+e*rl/5;return[h+S*Math.cos(t),_+x*.48,y-S*Math.sin(t)]};for(let r=0;r<5;r++){let i=n(r),a=n(r+1);u(i,.81),u(a,.81),u(e,1.23),u(a,.81),u(i,.81),u(t,.32)}}}}let v=new $e;v.setAttribute(`position`,new Se(s,3)),v.setAttribute(`color`,new Se(c,3)),v.computeVertexNormals();let y=new Te(v,new Bt({vertexColors:!0,side:2}));return y.receiveShadow=y.castShadow=!0,y}function hl(e,t,n,r,i,a=[],o=!1,s,c=0){let l=1200,u=()=>document.createElement(`canvas`),d=u(),f=u(),p=u(),m=new wn;m.setCells(a),m.home(),m.resize(l,782),m.update();let h=new nl(d);h.zona=t,h.resize(l,782);let g=new kc(f);if(g.setSize(l,782),s?.cells.size){let r=sl(e,s,l,782),i=ml(s,r,t,o);e.add(i);try{g.render(e,r)}finally{i.removeFromParent(),i.material.dispose(),i.geometry.dispose()}let a=f.getContext(`2d`);a.save();let c=a.createLinearGradient(0,203,0,267);c.addColorStop(0,n===`noche`?`#34394e`:n===`dia`?`#9eae99`:`#d0b99b`),c.addColorStop(1,`transparent`),a.fillStyle=c,a.fillRect(0,0,l,782);let u=a.createLinearGradient(0,189,0,242);u.addColorStop(0,`#0000`),u.addColorStop(1,`#000`),a.globalCompositeOperation=`destination-in`,a.fillStyle=u,a.fillRect(0,0,l,782),a.globalCompositeOperation=`source-atop`,a.scale(1,.64);let d=a.createRadialGradient(l/2,718,417,l/2,718,790);d.addColorStop(0,`transparent`),d.addColorStop(1,`#1235367a`),a.fillStyle=d,a.fillRect(0,0,l,782/.64),a.restore()}else g.render(e,m.cam);h.compose(m,n,s?[]:a,o),h.draw(0,!1),p.width=1256,p.height=957;let _=p.getContext(`2d`);_.fillStyle=`#fff2d6`,_.fillRect(0,0,p.width,p.height),_.drawImage(d,28,28,l,782),_.drawImage(f,28,28,l,782),_.fillStyle=`#153b40`,_.font=`600 69px Caslon, Georgia, serif`,_.fillText(r,48,886,855),_.font=`600 24px DM, sans-serif`,_.fillText(i.toUpperCase(),51,928,855),_.translate(1100,810),_.rotate(-.19),_.fillStyle=`#fff2d6`,_.beginPath(),_.arc(0,0,107,0,Math.PI*2),_.fill(),_.strokeStyle=_.fillStyle=`#a94d34`,_.lineWidth=5;for(let e of[96,87])_.beginPath(),_.arc(0,0,e,0,Math.PI*2),_.stroke(),_.lineWidth=2;_.lineJoin=`round`,_.lineWidth=4,_.beginPath(),_.moveTo(-67,8);for(let[e,t]of[[-26,-44],[2,-7],[26,-33],[64,8],[-67,8]])_.lineTo(e,t);_.stroke(),_.beginPath(),_.arc(7,-47,9,0,Math.PI*2),_.fill(),_.textAlign=`center`,_.font=`800 21px DM, sans-serif`,_.fillText(`PARAJES`,0,38,148),_.lineWidth=2;for(let e=0;e<3;e++){_.beginPath();for(let t=0;t<10;t++){let n=t*Math.PI/5,r=t%2==0?10:4.5;_.lineTo((e-1)*27+r*Math.sin(n),56-r*Math.cos(n))}_.closePath(),e<c&&_.fill(),_.stroke()}return p.toDataURL(`image/jpeg`,.96)}var gl=e=>kn(e,0,1),_l=e=>e*e*(3-2*e);function vl(e,t,n=!1){let r=gl(t/235),i=(1-r)**3;return n?(e.position.y=.52*i,r<1):(e.position.y=.54-.35*i+.065*Math.sin(r*Math.PI),e.rotation.z=.052*i,e.rotation.x=-.065*i,e.scale.setScalar(.958-.12*i),r<1)}var yl=class{partes=[];bosque;inicio=0;altura=0;gesto=`colocar`;brisa(e,t){this.partes.length||(this.iniciar([e],t,`brisa`),this.bosque||this.terminar())}iniciar(e,t,n,r=.54){this.terminar(),this.inicio=t,this.altura=r,this.gesto=n,this.partes=e.map(e=>({obj:e,y:e.position.y}));for(let t of e)t.traverse(e=>{if(!(e instanceof Te))return;let t=e.geometry.userData.arboles;if(!t?.length)return;let n=e.geometry.getAttribute(`position`);this.bosque={arboles:t,pos:n,base:n.array.slice()}})}terminar(){for(let{obj:e,y:t}of this.partes)e.position.y=t;if(this.bosque){let{pos:e,base:t}=this.bosque;e.array.set(t),e.needsUpdate=!0}this.partes=[],this.bosque=void 0}tick(e){if(!this.partes.length)return!1;let t=Math.max(0,e-this.inicio);if(t>=(this.bosque?860:395))return this.terminar(),!0;let n=this.gesto===`confirmar`,r=gl(t/(n?92:175)),i=Math.max(0,t-(n?92:175)),a=Math.exp(-i/66),o=this.gesto===`brisa`?0:n?-.112*_l(r)*Math.cos(i*.038)*a:this.altura*(1-r*r)+.086*Math.sin(i*.036)*a;for(let{obj:e,y:t}of this.partes)e.position.y=t+o;if(this.bosque){let{pos:e,base:r,arboles:i}=this.bosque;for(let{inicio:a,fin:o,x:s,y:c,z:l}of i){let i=Math.max(0,t-44*(s+1.9)-24*(l+1.9)),u=gl(i/375),d=this.gesto===`colocar`?.45+.55*_l(u)+.13*Math.sin(u*Math.PI)**2:1,f=gl(i/610),p=this.gesto===`brisa`?.058*Math.sin(2*Math.PI*f)*Math.sin(Math.PI*f):(n?.105:.071)*Math.sin(3*Math.PI*f)*(1-f)**2*2.1,m=Math.cos(p)*d,h=Math.sin(p)*d;for(let t=a*3;t<o*3;t+=3){let n=r[t]-s,i=r[t+1]-c;e.array[t]=s+m*n-h*i,e.array[t+1]=c+h*n+m*i,e.array[t+2]=l+d*(r[t+2]-l)}}e.needsUpdate=!0}return!0}};function bl(e){let t=Math.max(10,...e),n=e.filter(e=>e===t).length;return t>10&&n<=4&&n<e.length?t:1/0}function xl(e,t,n,r,i){let a=e.area,o=kn(e.focal/e.distance/22,.56,1),s=[],c=e=>{let t=e.radio+2;e.x=kn(e.x,a.left+t,a.right-t),e.y=kn(e.y,a.top+t,a.bottom-t)};for(let l of t){let t=e.project(Pn(l,Dn)),{x:u,y:d}=t;if(!t.visible||u<a.left-18||u>a.right+18||d<a.top-18||d>a.bottom+18)continue;let f=r&&l.q===0&&l.r===0,p=n.get(Fe(l.q,l.r))??10,m=l.q===i?.q&&l.r===i.r,h={cell:l,ancla:t,x:u,y:d,radio:f?20:p>10?Math.max(12,16*o):Math.max(p<10?10:9,12*o),puntos:p,central:f,elegida:m};c(h),s.push(h)}let l=s.map(()=>({x:0,y:0,n:0}));for(let e=0;e<48;e++){let e=!1;for(let t=1;t<s.length;t++){let n=s[t];for(let r=0;r<t;r++){let i=s[r],a=n.radio+i.radio+5,o=n.x-i.x,c=n.y-i.y;if(Math.abs(o)>=a||Math.abs(c)>=a)continue;let u=Math.sqrt(o*o+c*c);if(u>=a-.1)continue;let d=(a-u)*.56,f=u?d*o/u:d,p=u?d*c/u:0;l[t].x+=f,l[t].y+=p,l[t].n++,l[r].x-=f,l[r].y-=p,l[r].n++,e=!0}}if(!e)break;for(let e=0;e<s.length;e++){let t=l[e];if(!t.n)continue;let n=s[e],r=Math.max(1,Math.sqrt(t.n/3));n.x+=t.x/r,n.y+=t.y/r,c(n),t.x=t.y=t.n=0}}return s}function Sl(e,t){let n,r=484;for(let i of e){let e=(i.x-t.x)**2+(i.y-t.y)**2;e<r&&(n=i,r=e)}return n}function Cl(e,t,n,r){let{left:i,right:a,top:o,bottom:s}=e.area,c=e.project(Pn(n,Dn)),l=kn(1.95*e.focal/e.distance,25,157)+r/2+9,u=kn(1.8*Math.sin(e.tilt)*e.focal/e.distance+17,36,134),d=(e,c)=>{let l=kn(e,i+r/2+4,a-r/2-4),u=kn(c,o+19,s-19);for(let e of t)if((e.cell.q!==n.q||e.cell.r!==n.r)&&Math.abs(e.y-u)<e.radio+19&&Math.abs(e.x-l)<e.radio+r/2+4)return;return{x:l,y:u}},{x:f,y:p}=c,m=d(f,p+u)??d(f+l,p)??d(f-l,p)??d(f,p-u-22);if(m)return m;for(let e=36;e<s-o+36;e+=36)for(let t of[f,f+l,f-l,i,a]){let n=d(t,p+e)??d(t,p-e);if(n)return n}}var wl=new H(16760403),Tl={tarde:[16769978,3.25,16774384,16763040,1.95],dia:[16774105,3.1,14742527,16767683,1.88],noche:[9815807,1.5,10395619,9862850,1.06]};function El(e){let t=e.getContext(`webgl2`,{alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:`low-power`});if(!t)return new kc(e);let n=new To({canvas:e,context:t,alpha:!0,antialias:!0});return n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.setClearColor(0,0),n}var Dl=new je({color:16772246,side:2});function Ol(e,t=.022){let n=[];if(e instanceof o){let t=e.children[0].geometry.getAttribute(`position`);for(let e=0;e<t.count;e++){let r=Math.abs(t.getX(e)),i=Math.abs(t.getZ(e));Math.max(r,r*.5+i*Math.sqrt(3)/2)>=bn-.001&&n.push(new W(t.getX(e),t.getY(e)+.025,t.getZ(e)))}n.sort((e,t)=>Math.atan2(e.z,e.x)-Math.atan2(t.z,t.x))}else for(let e=0;e<6;e++){let[t,r]=Rn(e);n.push(new W(t,-.038,r))}let r=[],i=[];for(let[e,a]of n.entries()){r.push(a.x*1.006,a.y,a.z*1.006,a.x*(1-t),a.y,a.z*(1-t));let o=e*2,s=(e+1)%n.length*2;i.push(o,s,o+1,s,s+1,o+1)}let a=new $e;a.setAttribute(`position`,new Se(r,3)),a.setIndex(i);let s=new Te(a,Dl);return s.raycast=()=>{},e.add(s),s}var kl=class{compacta=!1;invierno=!1;cubierto=!1;camera=new wn;scene=new fe;root=new o;land=new jn;obras=new Bn;selected=[];working=!1;paisaje=new o;material=new Bt({vertexColors:!0,side:2});zona;sun=new ye;ambient=new oe;draw;agua;papel;fx;brisa=new Ys;oleaje=new Ws;nightWindows=new WeakMap;ray=new De(new W,new W(0,-1,0));movimientoReducido=matchMedia(`(prefers-reduced-motion: reduce)`);still=this.movimientoReducido.matches;lastFx=-1/0;lastBusy=!1;w=1;h=1;light=`tarde`;open=[];valores=new Map;propuesta;puntas=[];cierres=new Set;opciones(t,n,r,i=new Set){if(this.cierres=i,this.puntas=[],r&&this.mapa){for(let t of this.mapa.cells.values())if(ie(Tt(t.def),A(t))===r)for(let i of Ee(t))n.has(G(e(t.cell,i)))&&!this.mapa.get(e(t.cell,i))&&this.puntas.push({cell:t.cell,lado:i,agua:r===`agua`})}this.open=t,this.valores=n,this.mejor=bl([...n.values()].filter(e=>e>0)),this.camera.dirty=!0,this.visibles=this.guias(),this.lastFx=-1/0}visibles=[];get marcas(){return this.visibles}mejor=1/0;seleccionRegion=[];relojRegion=0;festejo;destacar(e,t=2950){clearTimeout(this.relojRegion),this.seleccionRegion=e,this.lastFx=-1/0,t&&e.length&&(this.relojRegion=window.setTimeout(()=>this.destacar([]),t))}celebrar(e){if(!e.length)return;let t=e.map(e=>{let t=Pn(e,this.mapa?.get(e)?.def.kind===`lago`?-.16:.08);return{centro:t,borde:Array.from({length:6},(e,n)=>{let[r,i]=Rn(n,1.97);return new W(r,0,i).add(t)})}}),[n,r,i]=e,a=t[0].centro.clone();i&&B(n,r)===1&&B(r,i)===1&&B(n,i)===1&&a.add(t[1].centro).add(t[2].centro).multiplyScalar(1/3),a.y=.21,this.festejo={inicio:performance.now(),fichas:t,vertice:a},this.lastFx=-1/0}iluminarObjetivo(e){if(!this.festejo)return;let{inicio:t,fichas:n,vertice:r}=this.festejo,i=this.still?1.26:e-t/1e3,a=kn((2.4-i)/.54,0,1),o=this.fx,s=this.camera,c=kn(s.focal/s.distance,14,44);o.save(),o.lineJoin=`round`;for(let[e,t]of n.entries()){let l=i-.44*e/Math.max(1,n.length-1);if(l<0)continue;let u=t.borde.map(e=>s.project(e));if(u.some(e=>!e.visible))continue;let d=a*kn(l/.16,0,1),f=Math.max(0,1-Math.abs(l-.2)/.42);o.beginPath();for(let e of u)o.lineTo(e.x,e.y);o.closePath(),o.globalAlpha=d*(.1+.26*f),o.fillStyle=`#ffe384`,o.fill(),o.globalAlpha=d*.8,o.lineWidth=4.8+f*2,o.strokeStyle=`#9a581e`,o.stroke(),o.globalAlpha=d,o.lineWidth=2.6+f*2,o.strokeStyle=f>.35?`#fffbd0`:`#ffdd74`,o.stroke();let p=kn(l/.6,0,1);if(p>0&&p<1){let e=t.centro.clone().lerp(r,p);e.y+=Math.sin(p*Math.PI)*.9;let n=s.project(e);this.estrella(n.x,n.y,c*.36*Math.sin(p*Math.PI))}}let l=s.project(r);if(l.visible&&i>.65){let e=kn((i-.65)/.33,0,1),t=c*(.46+Math.sin(e*Math.PI)*.28);o.globalAlpha=a*e;let n=o.createRadialGradient(l.x,l.y,0,l.x,l.y,t*2.5);n.addColorStop(0,`#fff9ac`),n.addColorStop(.38,`#ffbe42bd`),n.addColorStop(1,`#ffb43500`),o.fillStyle=n,o.fillRect(l.x-t*2.5,l.y-t*2.5,5*t,5*t),this.estrella(l.x,l.y,t),this.estrella(l.x-1.1*t,l.y-t*.6,t*.32),this.estrella(l.x+.95*t,l.y+t*.54,t*.22)}o.restore()}estrella(e,t,n){let r=this.fx,i=n*.12;r.beginPath(),r.moveTo(e,t-n),r.quadraticCurveTo(e+i,t-i,e+n*.78,t),r.quadraticCurveTo(e+i,t+i,e,t+n),r.quadraticCurveTo(e-i,t+i,e-n*.78,t),r.quadraticCurveTo(e-i,t-i,e,t-n),r.lineWidth=1.4,r.strokeStyle=`#a35913`,r.stroke(),r.fillStyle=`#fffde3`,r.fill()}marcarRegion(t,n){if(!t.length)return;let r=new Set(t.map(G)),i=this.fx;i.save(),i.lineJoin=i.lineCap=`round`,i.beginPath();for(let n of t){let t=this.mapa?.get(n)?.def.kind===`lago`,a=Pn(n,t?-.21:.07);for(let t=0;t<6;t++)if(!r.has(G(e(n,t))))for(let e of[t-1,t]){let[n,r]=Rn(e),o=this.camera.project(new W(n,0,r).add(a));e===t?i.lineTo(o.x,o.y):i.moveTo(o.x,o.y)}}i.globalAlpha=.58,i.strokeStyle=`#4a361b`,i.lineWidth=4,i.stroke(),i.globalAlpha=.86+.13*Math.cos(n*4),i.lineWidth=2.1,i.strokeStyle=`#ffea88`,i.stroke(),i.restore()}marcarRumbo(e,t,n,r){if(r?.trazado){let i=this.fx,a=s(r.patron,t);i.save();for(let t=0;t<6;t++){let o=!!(r.bloqueos&1<<t),s=!!(r.enlaces&1<<t);if(!o&&!s&&!a.includes(t))continue;let c=t*Math.PI/3,l=this.camera.project(new W(Math.cos(c)*1.71,0,-Math.sin(c)*1.71).add(Pn(e,n===`lago`?-.12:.16)));l.visible&&(i.beginPath(),i.arc(l.x,l.y,o||s?8.5:5,0,2*Math.PI),i.fillStyle=s?`#087555`:o?`#ad3a1d`:ie(n,r.patron)===`agua`?`#129cc0`:`#da862a`,i.fill(),i.lineWidth=1.6,i.strokeStyle=`#fff7d2`,i.stroke(),(s||o)&&(i.beginPath(),i.lineWidth=2,i.lineCap=`round`,i.lineJoin=`round`,s?(i.moveTo(l.x-3.6,l.y),i.lineTo(l.x-1,l.y+2.5),i.lineTo(l.x+3.8,l.y-3)):(i.moveTo(l.x-2.5,l.y-2.5),i.lineTo(l.x+2.5,l.y+2.5),i.moveTo(l.x+2.5,l.y-2.5),i.lineTo(l.x-2.5,l.y+2.5)),i.stroke()))}i.restore();return}if(t<0)return;let i=this.fx,a=n===`bosque`?[t,(t+2)%6]:[t];i.save();let o=Pn(e,n===`lago`?-.18:.14);for(let e of a){let t=e*Math.PI/3,r=this.camera.project(new W(Math.cos(t)*1.7,0,-Math.sin(t)*1.7).add(o));r.visible&&(i.beginPath(),i.arc(r.x,r.y,4.2,0,2*Math.PI),i.fillStyle=n===`bosque`||n===`lago`?`#46d4ea`:`#ffce65`,i.lineWidth=4,i.strokeStyle=`#23594e`,i.stroke(),i.lineWidth=1.6,i.strokeStyle=`#fff9d5`,i.stroke(),i.fill())}i.restore()}agrupadas=0;get fueraDeVista(){return this.open.length-this.visibles.length-this.agrupadas}celdas=[];navegacion=new mc;mallas=new Map;ribera;borde=``;arranque=!1;pulso;asiento=new yl;bandurrias=new ec;foco;entorno=new o;ocultas=new Set;mapa;casas=[];nombre(e,t=!1){let n=this.mapa?.get(e);if(!n||!this.mapa)return``;let r=this.land.at(e)?.children[0],i=r instanceof Te?r.geometry.userData.cordillera?.familia:void 0,a=Tt(n.def),o=as(n,this.mapa,this.casas,i);return!t||o===d[a]||a===`pueblo`?o:a===`monte`?o+` · `+as(n,this.mapa,this.casas):d[a]+` · `+o}ubicaciones=new Set;chosen;aro;constructor(e,t,n){this.draw=El(e),this.fx=n.getContext(`2d`),this.papel=t.getContext(`2d`),this.agua=new nl(t),this.root.add(this.land.group,this.paisaje,this.obras.group),this.scene.add(this.root,this.sun,this.sun.target,this.ambient,this.navegacion.grupo);let r=this.sun;r.layers.enable(1),this.ambient.layers.enable(1),r.castShadow=!0,r.shadow.mapSize.setScalar(1536),r.shadow.normalBias=.019,r.shadow.bias=-26e-5,r.shadow.intensity=.84,this.setLight(`tarde`),this.camera.surface=(e,t)=>{this.ray.ray.origin.set(e,12,t);let n=this.land.group.children.filter(n=>Math.abs(n.position.x-e)<2&&Math.abs(n.position.z-t)<2);return this.ray.intersectObjects(n.map(e=>e.children[0]),!1)[0]?.point.y??-.38},e.addEventListener(`webglcontextrestored`,()=>{this.camera.dirty=this.draw.shadowMap.needsUpdate=!0})}windows(e=this.root){e.traverse(e=>{if(!(e instanceof Te))return;let t=e.geometry.getAttribute(`color`);if(!t)return;let n=this.nightWindows.get(e);if(!n){n=[];for(let e=0;e<t.count;e++)Math.abs(t.getX(e)-wl.r)+Math.abs(t.getY(e)-wl.g)+Math.abs(t.getZ(e)-wl.b)<1e-4&&n.push(e,t.getX(e),t.getY(e),t.getZ(e));this.nightWindows.set(e,n)}for(let e=0;e<n.length;e+=4)this.light===`noche`?t.setXYZ(n[e],15,4.7,.34):t.setXYZ(n[e],n[e+1],n[e+2],n[e+3]);n.length&&(t.needsUpdate=!0)})}ajustarSol(){let{x:e,z:t,radio:n}=this.camera.limites,r=Math.max(14,n+5),i=this.light,a=this.sun;a.target.position.set(e,0,t),a.position.set(-19,i===`dia`?36:20,i===`noche`?-12:11);let o=Math.max(a.position.length(),r+2);a.position.setLength(o).add(a.target.position);let s=a.shadow.camera;Object.assign(s,{left:-r,right:r,top:r,bottom:-r,near:.15,far:Math.max(100,o+r)}),s.updateProjectionMatrix()}setLight(e){this.light=e;let[t,n,r,i,a]=Tl[e];this.ambient.color.set(r),this.ambient.groundColor.set(i),this.ambient.intensity=a,this.sun.color.set(t),this.sun.intensity=n,this.ajustarSol(),this.cubierto&&yc(this.root,!1),this.windows(),this.cubierto&&yc(this.root,!0),this.draw.shadowMap.needsUpdate=this.camera.dirty=!0}litoral(e,t){let r=t+`|`+[...e.cells].map(([t,r])=>[t,Tt(r.def),r.rot,A(r),we(r),O(r,e).join(``),n(r.def)].join(`:`)).sort().join(`;`);if(this.borde!==r){this.borde=r,this.ribera&&=(this.ribera.removeFromParent(),this.ribera.geometry.dispose(),void 0);let n=rr(e,t);n&&(this.ribera=new Te(n,this.material),this.ribera.receiveShadow=!0,this.ribera.raycast=()=>{},this.paisaje.add(this.ribera))}let i=Vt(e),a=Wn(e),o=new Map;for(let[r,s]of e.cells){let c=Tt(s.def),l=a.get(r),u=n(s.def);if(!l&&c!==`lago`&&c!==`linde`&&(c!==`soto`||u===0))continue;let d=i.get(r)??-1,f=c===`lago`?er(e,s.cell):``,p=[r,c,s.def.id,s.rot,u,A(s),we(s),d,t,f,l?JSON.stringify(l):``].join(`/`),m=this.mallas.get(p);if(!m){let n=ir(e,s.cell,c,t,u,d,l);m=new Te(n,this.material),c===`lago`&&this.oleaje.incluir(m),m.position.copy(Pn(s.cell)),m.userData.cell=s.cell,m.userData.agua=c===`lago`||c===`termas`,m.receiveShadow=m.castShadow=!0,this.paisaje.add(m)}o.set(p,m)}for(let[e,t]of this.mallas)o.has(e)||(t.removeFromParent(),t.geometry.dispose());this.mallas=o,this.navegacion.sync(e,i,o.values())}sync(e,t,n=[],r,i){this.festejo=void 0,this.destacar([]);let a=this.foco?.obj&&r&&G(this.foco.cell)===G(r)?this.foco.obj.position.y:void 0;this.quitarFoco(),this.asiento.terminar(),this.aro?.removeFromParent(),this.aro?.geometry.dispose(),this.aro=void 0,this.cubierto&&yc(this.root,!1),this.zona=this.agua.zona=t,this.celdas=[...e.cells.values()].map(e=>e.cell),this.ubicaciones=new Set(e.cells.keys()),this.camera.setCells(this.celdas,this.celdas.filter(t=>e.villages.has(G(t)))),this.arranque=!this.celdas.length,this.arranque&&(this.pulso=void 0),this.litoral(e,t),this.bandurrias.sync(e);let o=Vn(e),s=o.find(e=>e.cell.q===r?.q&&e.cell.r===r?.r&&i===e.sector);this.selected=s?[s,...o.filter(e=>e!==s&&e.esquina===s.esquina)]:[],this.propuesta=void 0,this.puntas=[],this.mapa=e,this.casas=o,this.land.art=Yn(e,t,o);let c=Xn(e);this.land.sync(c),this.obras.sync(o,r,a!==void 0),this.root.updateMatrixWorld(!0),this.open=n,this.visibles=[],this.agrupadas=0,r&&!s&&this.vistaLejana&&(!this.chosen||G(this.chosen)!==G(r))&&this.camera.encuadrarObjetivo(r),this.chosen=s?void 0:r;let l=[...this.obras.chimneys];for(let e of this.mallas.values())for(let t of e.geometry.userData.chimneys??[])l.push(new W().fromArray(t).add(e.position));for(let{cell:e}of c.cells.values()){let t=this.land.at(e);t.userData.cell=e,Un(t);for(let e of t.userData.chimneys??[])l.push(new W().fromArray(e))}if(this.light===`noche`&&this.windows(),this.invierno&&yc(this.root,!0),this.brisa.sync(l,this.land.group),this.cubierto=this.invierno,r&&!s){let e=this.land.at(r)??this.detalleEn(r);e&&(this.aro=Ol(e,this.compacta?.067:.022)),this.still||this.asentar(r,!1,a)}this.ajustarSol(),this.draw.shadowMap.needsUpdate=this.camera.dirty=!0}resize(e,t){this.w=e,this.h=t,this.camera.resize(e,t),this.camera.update(),this.visibles=this.guias(),this.agua.resize(e,t);let n=Math.min(2,devicePixelRatio,Math.sqrt(18e5/(e*t)));this.fx.canvas.width=Math.round(e*n),this.fx.canvas.height=Math.round(t*n),this.fx.setTransform(n,0,0,n,0,0),this.draw instanceof kc||(this.draw.setPixelRatio(Math.min(2.25,devicePixelRatio,Math.sqrt(25e5/(e*t)))),this.draw.setSize(e,t,!1))}postal(e,t,n=!1,r=0){this.quitarFoco(),this.asiento.terminar();let i=performance.now();return this.obras.tick(i),this.obras.tick(i+1e3),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0,hl(this.scene,this.zona,this.light,e,t,this.celdas,this.invierno,n?this.mapa:void 0,r)}zoomCasa(){let e=this.selected[0];if(!e)return;let t=this.selected.reduce((e,t)=>e+t.x,0)/this.selected.length,n=this.selected.reduce((e,t)=>e+t.z,0)/this.selected.length,r=this.camera,i=e.ala?e.ala.angle+Math.PI/2:e.casa.angle,a=r.distanciaDetalle(e.pisos,this.selected.length),o=new De,s=1/0,c=r.yaw,l=29;for(let u of[28,43,57])for(let d of[-.27,.27,Math.PI-.27,Math.PI+.27,-.84,.84,Math.PI-.84,Math.PI+.84]){let f=i+d,p=u*Math.PI/180,m=new W(Math.cos(p)*Math.sin(f),Math.sin(p),Math.cos(p)*Math.cos(f)),h=new W(t,.28+e.pisos*.21,n).addScaledVector(m,a),g=.027*(u-28)+.22*Math.abs(Math.atan2(Math.sin(f-r.yaw),Math.cos(f-r.yaw)))+.24*Math.abs(Math.sin(d))+(e.ala?0:.86*(1-Math.cos(d)));if(!(g>=s)){for(let e of this.selected){let t=new W(e.x,.23+.31*e.pisos,e.z);o.set(h,t.clone().sub(h).normalize()),o.far=h.distanceTo(t);let n=o.intersectObject(this.root,!0)[0];n&&n.object.userData.casa?.esquina!==e.esquina&&(g+=2)}g<s&&(s=g,c=f,l=u)}}r.detail(t,n,e.pisos,c,l,a)}detalleEn(e){for(let t of this.mallas.values())if(G(t.userData.cell)===G(e))return t}asentar(e,t,n){let r=G(e),i=this.obras.group.children.filter(e=>G(e.userData.cell)===r),a=this.land.at(e),o=this.detalleEn(e);a&&i.push(a),o&&i.push(o),this.asiento.iniciar(i,performance.now(),t?`confirmar`:n===void 0?`colocar`:`apoyar`,n)}onda(e,t){this.still||(this.asentar(e,!0),this.pulso={p:Pn(e,t===`lago`?-.22:.04),t:performance.now()+65,tipo:t})}quitarFoco(){if(this.foco){if(this.foco.obj){for(let e of this.ocultas)e.visible=!0;this.ocultas.clear(),Nn(this.entorno),Nn(this.foco.obj),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0}this.foco=void 0,this.lastFx=-1/0}}ocultar(e){e&&e.visible&&(this.ocultas.add(e),e.visible=!1)}mirar(e,t,r,i,a,s){let c=r?.get(e),l=c&&[c.rot,n(c.def),A(c),we(c)].join(`/`),u=r?void 0:a?m(a):this.nombre(e,!0);if(this.foco&&G(this.foco.cell)===G(e)&&t===this.foco.tipo&&u===this.foco.nombre&&l===this.foco.modelo&&!!r==!!this.foco.obj)return;this.quitarFoco();let d;if(r){let n=pt(e).filter(e=>{let n=Tt(r.get(e)?.def);return n&&cs(t,n)}),i=new Set(n.map(G).filter(e=>r.villages.has(e))),a=Mt(t)||[...i].some(e=>!A(r.cells.get(e))),s=a?Vn(r):this.casas,c=new Map;if(a&&i.size)for(let e of this.obras.group.children){let t=e.userData.casa;e instanceof Te&&t&&i.has(G(t.cell))&&c.set(G(t.cell)+`/`+t.sector,e)}let l=e=>{if(!a)return!1;let t=G(e.cell)+`/`+e.sector;return c.get(t)?.userData.casa.clave!==e.clave||(c.delete(t),!1)},u=$n(r,this.zona,s);if(d=u(e,t===`lago`?this.oleaje.material:this.material),this.scene.add(d),t===`lago`||n.some(e=>r.get(e)?.def.kind===`lago`)){this.ocultar(this.ribera);let e=rr(r,this.zona);e&&this.entorno.add(new Te(e,this.material))}d.updateMatrixWorld(!0),this.light===`noche`&&this.windows(d),this.invierno&&yc(d,!0);for(let e of n){let t=u(e,r.get(e)?.def.kind===`lago`?this.oleaje.material:this.material,l);this.entorno.add(t),this.ocultar(this.land.at(e)),this.ocultar(this.detalleEn(e))}for(let e of c.values())this.ocultar(e);this.entorno.children.length&&(this.scene.add(this.entorno),this.entorno.updateMatrixWorld(!0),this.light===`noche`&&this.windows(this.entorno),this.invierno&&yc(this.entorno,!0));let f=d.children[0];(f instanceof o||f instanceof Te)&&Ol(f),vl(d,this.still?250:0,this.ocultas.size>0),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0}else if(!this.still){let t=this.land.at(e);t&&this.asiento.brisa(t,performance.now())}let f=r&&i&&!i.impedida?ut(r,e,i):void 0;this.foco={obj:d,cell:e,tipo:t,premio:i,pista:s,nombre:u,modelo:l,inicio:performance.now(),grupo:f},this.lastFx=-1/0}get vistaLejana(){return this.camera.extenso&&this.camera.focal/this.camera.distance<7}guias(){let e=this.open;if(this.agrupadas=0,this.vistaLejana){let t=new Map,{left:n,right:r,top:i,bottom:a}=this.camera.area;for(let o of e){let{x:e,y:s,visible:c}=this.camera.project(Pn(o,Dn));if(!c||e<n-18||e>r+18||s<i-18||s>a+18)continue;let l=Math.floor(e/34)+`,`+Math.floor(s/34),u=t.get(l);u&&this.agrupadas++,(!u||(this.valores.get(G(o))??10)>(this.valores.get(G(u))??10))&&t.set(l,o)}e=[...t.values()]}return xl(this.camera,e,this.valores,this.arranque,this.chosen)}pick(e){let t=Sl(this.visibles,e);if(t)return{cell:t.cell,marcada:!0};let n=this.camera.cast(e).intersectObject(this.root,!0).find(e=>e.object.visible||e.object instanceof Te&&this.ocultas.has(e.object));if(n){let e=n.object.userData.cell??n.object.parent?.userData.cell;if(e)return{cell:e,casa:n.object.userData.casa}}let r=this.camera.plane(e,Dn);if(!r)return;let i=Ue(r.x,r.z);if(!this.ubicaciones.has(G(i)))return{cell:i,marcada:this.visibles.some(e=>G(e.cell)===G(i)&&Math.hypot(e.ancla.x-e.x,e.ancla.y-e.y)<=e.radio)}}frame(e){this.still!==this.movimientoReducido.matches&&(this.still=this.movimientoReducido.matches,this.lastFx=-1/0);let t=this.camera;(t.busy||t.dirty||this.lastBusy)&&t.update(e);let n=this.foco,r=!!n?.obj&&!this.still&&vl(n.obj,e-n.inicio,this.ocultas.size>0),i=this.asiento.tick(e),a=this.obras.tick(e)||i||r,o=t.busy||a,s=this.draw instanceof kc,c=t.dirty;(c||a||this.working)&&this.brisa.invalidar();let l=this.navegacion.tick(e,this.still||s)||c||a||this.working||o!==this.lastBusy;if(!a&&!this.working||s&&a||(this.draw.shadowMap.needsUpdate=!0),this.working=a,l){t.dirty&&(this.visibles=this.guias());let r=this.draw;if(s&&(o!==this.lastBusy||t.dirty)){let e=o?t.busy?35e4:82e4:19e5;r.setPixelRatio(Math.min(o?1:2,Math.sqrt(e/(this.w*this.h)))),r.setSize(this.w,this.h)}this.lastBusy=o,this.oleaje.cuadro(e,this.still),r.render(this.scene,t.cam),c&&(this.agua.compose(t,this.light,n?.obj?[...this.celdas,n.cell]:this.celdas,this.invierno),this.grilla()),t.dirty=!1}else this.draw instanceof To&&!o&&!this.still&&!n?.obj&&t.focal/t.distance>10&&this.oleaje.animar(e,this.draw,this.scene,t.cam);this.agua.draw(e,o),this.festejo&&e-this.festejo.inicio>=2400&&(this.festejo=void 0,this.lastFx=-1/0),(l||this.lastFx===-1/0||!this.still&&e-this.lastFx>48)&&(this.overlay(this.still?0:e*.001),this.lastFx=e)}overlay(e){let t=this.fx,n=this.camera;t.clearRect(0,0,this.w,this.h),this.invierno&&Sc(t,e,this.w,this.h);let r=this.light===`noche`,i=this.still||this.lastBusy||!!this.foco?.obj||!!this.festejo;if(this.brisa.draw(t,n,e,r,this.invierno,this.zona===`lacar`,i),this.bandurrias.draw(t,n,e,!r&&!i),this.pulso){let r=(e*1e3-this.pulso.t)/740;if(r>=1)this.pulso=void 0;else if(r>0){let{p:e}=this.pulso,i=n.project(e),a=(1.9+r*1.32)*n.focal/n.distance;i.visible&&(t.globalAlpha=(1-r)*.64,t.beginPath(),t.ellipse(i.x,i.y,a,a*Math.sin(n.tilt),0,0,2*Math.PI),t.strokeStyle=this.pulso.tipo===`lago`?`#dafef4`:`#fff1b9`,t.lineWidth=1.7,t.stroke(),t.globalAlpha=1,this.destellos(e,r,this.pulso.tipo))}}if(this.selected.length)for(let[r,i]of this.selected.entries()){let a=this.obras.cima(i)+.035,o=n.project(new W(i.x,a,i.z));if(!o.visible)continue;let s=r===0?6:3,c=o.y-6+Math.sin(e*3)*1.4;t.beginPath(),r===0?(t.moveTo(o.x-s,c-s*.9),t.lineTo(o.x,c+s*.28),t.lineTo(o.x+s,c-s*.9),t.closePath()):t.arc(o.x,c,s,0,2*Math.PI),t.strokeStyle=`#462412`,t.lineWidth=2,t.lineJoin=`round`,t.stroke(),t.fillStyle=r===0?`#fff6b8`:`#ffcd67`,t.fill()}let a=this.foco;if(this.seleccionRegion.length?this.marcarRegion(this.seleccionRegion,e):a?.grupo?.length&&this.marcarRegion(a.grupo,e),this.festejo&&this.iluminarObjetivo(e),this.open.length&&this.puntas.length&&!this.vistaLejana&&!this.chosen&&!a?.premio){t.save();for(let{cell:e,lado:n,agua:r}of this.puntas){let i=n*Math.PI/3,a=this.camera.project(new W(Math.cos(i)*1.83,0,-Math.sin(i)*1.83).add(Pn(e,.04)));a.visible&&(t.beginPath(),t.arc(a.x,a.y,4.3,0,Math.PI*2),t.fillStyle=r?`#118ab0`:`#c36a22`,t.fill(),t.strokeStyle=`#fff5cd`,t.lineWidth=1.7,t.stroke())}t.restore()}if(this.chosen&&this.mapa){let e=this.mapa.get(this.chosen);e&&(this.propuesta||!A(e))&&this.marcarRumbo(e.cell,we(e),Tt(e.def),this.propuesta)}else a?.premio&&this.marcarRumbo(a.cell,a.premio.giro,a.tipo,a.premio);this.visibles.length&&this.pintarGuias(e),this.foco&&this.etiqueta()}destellos(e,t,n){let r=this.fx,i=this.camera,a=n===`lago`||n===`termas`,o=n===`bosque`||n===`monte`,s=a?[`#b2ffff`,`#fffde8`]:o?[`#adc558`,`#f3b644`]:[`#ffdd98`,`#fffbea`],c=kn(.045*i.focal/i.distance,1.3,3);r.save();for(let n=0;n<15;n++){let a=2.4*n+e.x,l=kn((t-n%4*.032)*1.2,0,1),u=1.58+l*(.42+.2*Math.cos(n*7)),d=4*l*(1-l)*(.28+n%5*.095),f=i.project(new W(e.x+Math.sin(a)*u,e.y+d,e.z+Math.cos(a)*u));f.visible&&(r.globalAlpha=.88*Math.sin(Math.PI*l),r.fillStyle=s[n%2],r.beginPath(),r.ellipse(f.x,f.y,c*(o?1.45:1),c*(o?.6:1),a+l*4,0,2*Math.PI),r.fill())}r.restore()}etiqueta(){let{cell:e,tipo:t,premio:n,pista:r}=this.foco,i=this.fx,a=this.camera;if(!a.project(Pn(e,-.38)).visible)return;let o=n?.extra,s=n?.impedida?r||`No encaja`:n?`+`+n.puntos+` pts`+(r?`  ·  `+r:``)+(o?`  ·  +`+o+(o===1?` turno`:` turnos`):r?``:n.cortes?`  ·  `+n.cortes+(n.cortes===1?` corte`:` cortes`):n.encajes?`  ·  `+n.encajes+(n.encajes===1?` enlace`:` enlaces`):``):this.foco.nombre||d[t];i.save(),i.font=`bold 14px DM, sans-serif`;let c=Math.ceil(i.measureText(s).width)+24,l=Cl(a,this.visibles,e,c);if(!l)return i.restore();let{x:u,y:f}=l;i.beginPath(),i.roundRect(u-c/2,f-15,c,30,15),i.shadowColor=`#36251850`,i.shadowBlur=8,i.shadowOffsetY=2,i.fillStyle=n?.impedida?`#8e432d`:o?`#aa4825`:n?`#15493e`:`#fffae5`,i.fill(),i.shadowColor=`transparent`,i.lineWidth=1.25,i.strokeStyle=n?`#fff1bc`:`#bf935b`,i.stroke(),i.fillStyle=n?`#fffbe8`:`#21493c`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(s,u,f+.45),i.restore()}grilla(){let e=this.papel,t=this.camera,n=this.light===`noche`,r=this.foco?.obj?G(this.foco.cell):``,i=this.arranque?1:kn((t.tilt-.32)/.54,0,1);if(e.save(),i){e.globalAlpha=i;for(let{cell:i,central:a,puntos:o,elegida:s}of this.visibles){if(s||G(i)===r||this.compacta&&!a)continue;let c=o!==10,l=o>=30,u=Pn(i,Dn);e.beginPath();let d=!0;for(let n=0;n<6;n++){let[r,i]=Rn(n,1.9),a=t.project(new W(r,0,i).add(u));if(!a.visible){d=!1;break}e.lineTo(a.x,a.y)}d&&(e.closePath(),e.lineWidth=a?2:1,e.fillStyle=a?`#fffbdfbd`:l?`#ffcf676b`:c?`#fff9db6b`:`#fffde733`,e.fill(),a||e.setLineDash([4,4]),e.strokeStyle=a?`#b16931`:n?`#fff6ca7a`:l?`#a75e1d`:`#345b4575`,e.stroke(),e.setLineDash([]))}}e.restore()}pintarGuias(e){let t=this.fx,n=this.camera,r=this.foco?.obj?G(this.foco.cell):``;t.save(),t.lineCap=`round`;for(let e of this.visibles)G(e.cell)!==r&&(this.compacta&&e.elegida||Math.hypot(e.x-e.ancla.x,e.y-e.ancla.y)<=e.radio+1||(t.beginPath(),t.moveTo(e.ancla.x,e.ancla.y),t.lineTo(e.x,e.y),t.strokeStyle=`#203f37ab`,t.lineWidth=3,t.stroke(),t.strokeStyle=`#fff7dd`,t.lineWidth=1.5,t.stroke(),t.beginPath(),t.arc(e.ancla.x,e.ancla.y,2.3,0,Math.PI*2),t.fillStyle=`#fff7dd`,t.fill()));for(let i of this.visibles){if(G(i.cell)===r)continue;let{central:a,radio:o,puntos:s,elegida:c}=i;if(s<=0){c||this.marcaIncompatible(i);continue}if(!c&&!this.propuesta&&this.cierres.has(G(i.cell))&&(t.save(),t.globalAlpha=1,t.beginPath(),t.arc(i.x,i.y,this.compacta?13.5:o+3,0,2*Math.PI),t.lineWidth=4,t.strokeStyle=`#fff8df`,t.stroke(),t.lineWidth=2.5,t.strokeStyle=`#087ba3`,t.stroke(),t.restore()),this.compacta&&!a){c||this.marcaMovil(i);continue}let l=s!==10,u=s>=30,d=c&&Math.hypot(i.x-i.ancla.x,i.y-i.ancla.y)<=o?kn((1.04-n.tilt)/.24,0,1):1;d&&(t.globalAlpha=d,a&&(t.beginPath(),t.arc(i.x,i.y,o+5+1.3*Math.sin(e*3),0,Math.PI*2),t.fillStyle=`#fffad737`,t.fill()),t.beginPath(),t.arc(i.x,i.y,o,0,Math.PI*2),t.fillStyle=c?`#ffdf94`:a?`#b7552f`:u?`#ba5126`:l?`#216353`:`#285749e3`,t.fill(),t.strokeStyle=c?`#275044`:a||u?`#fff4cf`:`#ffffe7dd`,t.lineWidth=1.5,t.stroke(),t.beginPath(),c?(t.moveTo(i.x-o*.43,i.y),t.lineTo(i.x-o*.1,i.y+o*.3),t.lineTo(i.x+o*.47,i.y-o*.34),t.strokeStyle=`#204f42`,t.lineWidth=2.5,t.stroke()):l?(t.font=`bold `+Math.max(this.compacta?12:0,Math.round(o*.9))+`px DM, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffffec`,t.fillText(String(s),i.x,i.y+.4,o*1.7)):(t.moveTo(i.x-o*.44,i.y),t.lineTo(i.x+o*.44,i.y),t.moveTo(i.x,i.y-o*.44),t.lineTo(i.x,i.y+o*.44),t.strokeStyle=`#fffceb`,t.lineWidth=a?2.6:1.8,t.stroke()))}t.restore()}marcaIncompatible(e){let t=this.fx;t.save(),t.translate(e.x,e.y);let n=e.puntos===0;t.lineCap=t.lineJoin=`round`,t.globalAlpha=this.propuesta?.47:n?.85:.55,t.strokeStyle=this.light===`noche`?`#ffe9bc`:n?`#96501c`:`#664938`,t.lineWidth=n?1.9:1.6,t.beginPath(),t.arc(0,0,n?5.8:2.8,n?.05:0,n?5.42:2*Math.PI),n&&(t.lineTo(4,-8),t.moveTo(4,-4.4),t.lineTo(0,-4)),t.stroke(),t.restore()}marcaMovil(e){let t=this.fx,n=e.puntos===this.mejor&&!this.propuesta,r=this.light===`noche`,i=this.visibles.length>12&&this.camera.tilt>.86&&Math.hypot(e.x-e.ancla.x,e.y-e.ancla.y)<=e.radio,a=n?5.5:this.propuesta||i?3:4.5;t.save(),n&&(t.beginPath(),t.arc(e.x,e.y,11,0,Math.PI*2),t.fillStyle=`#ffd27b`,t.fill(),t.strokeStyle=`#a96821`,t.lineWidth=1,t.stroke()),t.globalAlpha=n?1:this.propuesta?.46:i?.61:.84,t.beginPath(),t.moveTo(e.x-a,e.y),t.lineTo(e.x+a,e.y),t.moveTo(e.x,e.y-a),t.lineTo(e.x,e.y+a),n||(t.strokeStyle=r?`#15352f`:`#fff8df`,t.lineWidth=4,t.stroke()),t.strokeStyle=n?`#763c14`:r?`#fff2cc`:`#305c4d`,t.lineWidth=1.8,t.stroke(),t.restore()}},J=e=>document.getElementById(e),Y=e=>J(e),Al=e=>`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,jl={port:Al(`<path d="m2 10 10-8 10 8M5 8v12h14V8M10 20v-7h4v7M3 20h18"/>`),home:Al(`<path d="m2 16 6-10 4.6 7.3 3.6-5.8L22 16H2Zm3 3.6h14"/><circle cx="13.9" cy="5" r="1.6"/>`),map:U(`fit`),tarde:Al(`<path d="M2 16h20M5 20h14M6.5 16a5.5 5.5 0 1 1 11 0M12 4v2M4.2 8l1.5 1.5M18.3 9.5 20 8"/>`),dia:Al(`<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5 6 6m12 12 1.5 1.5m0-15L18 6M6 18l-1.5 1.5"/>`),noche:Al(`<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14ZM17 3v5m-2.5-2.5h5"/>`),hide:Al(`<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`),inspect:Al(`<circle cx="10" cy="10" r="6.7"/><path d="m15 15 6 6M7 10h6M10 7v6"/>`)},Ml=J(`nombreJuego`).textContent.trim(),Nl=!1,Pl,Fl,X,Il,Ll=0,Rl=e=>`+`+e+(e===1?` turno`:` turnos`),zl=0,Bl=(Number(dr(`sellos`))||0)&7,Vl=Bl===7&&dr(`estacion`)===`invierno`,Hl=dr(`follaje`)===`lacar`?`lacar`:`bariloche`,Ul=`tarde`,Z,Wl=new Map;function Gl(e,t){let n=Wl.get(e);return e===`monte`?E(X.board,X.seed,X.patron(e)===`deshielo`,t,n):n!==void 0&&(e!==`soto`||pe(X.board,t).includes(n))?n:e===`bosque`?Jn(X):e===`hosteria`||e===`mercado`||e===`refugio`?zt(X.board,X.seed,e):e===`pueblo`?X.disenoCasas():ne(X.board,X.seed,e,t)}var Kl=new _n,ql=e=>Kl.leer(X,e),Jl=new WeakMap,Yl=Y(`giro`),Q=null,Xl=!1,$=new kl(J(`game`),J(`mar`),J(`fx`)),Zl=$.camera,Ql=J(`settings`),$l=J(`metas`),eu=[`port`,`home`,`map`],tu=document.querySelector(`nav`),nu=document.querySelector(`main`),ru=jo(nu,Zl),iu=J(`bautismo`),au=J(`nombreLago`),ou=Y(`bautizar`),su=matchMedia(`(max-width: 600px), (orientation: landscape) and (max-height: 550px), (pointer: coarse)`),cu=J(`game`).getAttribute(`aria-label`),lu=new Map,uu=new Map,du=0;function fu(e,t=2300){clearTimeout(du),J(`toast`).hidden=!e,J(`toast`).textContent=e,e&&(du=window.setTimeout(()=>{J(`toast`).hidden=!0},t))}function pu(){Il=mr(X,Il);let e=Bl;y.forEach((e,t)=>{We(X.logros,t)&&(Bl|=1<<t)}),e!==Bl&&lr(`sellos`,String(Bl)),X.puntos>Ll&&(Ll=X.puntos,lr(fr(`infinito`),String(Ll))),ur||fu(`El guardado local está desactivado`)}var mu=e=>`<img src="`+lu.get(e)+`" alt="`+d[e]+`">`,hu=new Map;function gu(e,t=!1,n=!1){let r=t?`recta`:n&&e===`monte`?`deshielo`:n&&e===`bosque`?`recta`:void 0;if(!r)return mu(e);let i=[Hl,e,r].join(`/`);if(!hu.has(i)){let t=document.createElement(`canvas`);Kn(t,e,Hl,r,r===`deshielo`?5:0,0,r===`deshielo`?21:0),hu.set(i,t.toDataURL())}let a=t?`Casas con calle`:e===`monte`?`Deshielo`:`Arroyo`;return`<img src="`+hu.get(i)+`" alt="`+a+`">`}function _u(e){Q&&Ju();let t=wt[e-Ke.length-mt.length];if(t){let{cantidad:e,celdas:n}=X.distancias[t];if(!n.length)return;Zl.encuadrarObjetivo(n[n.length-1]),$.destacar(n,4800);let r=e===5?`Conectá el segundo caserío`:e+`/5 tramos`;fu($t[t].titulo+` · `+r,3400);return}if(e>=Ke.length){let t=mt[e-Ke.length],n=It(X.board,t);if(!n.length)return;Zl.encuadrarObjetivo(n[0]),$.destacar(n,4400);let r=Et(t,n.length),i=t===`lago`&&n.length>=6&&!X.lago(n[0])?.nombre?` · Tocá el lago para nombrarlo`:r.puntos?` · +`+r.puntos+` pts`:``;fu(r.titulo+` · `+n.length+`/`+r.meta+i,3600);return}let n=Ke[e],r=X.regiones[e],i=nn(X.board,r.inicio);Zl.encuadrarObjetivo(i[0]),$.destacar(i,4400),fu([`Extendé el bosque`,`Sumá cerros`,`Conectá casas por calle`,`Extendé el lago`,`Separá las casas de la orilla 3 pasos`][e]+` · `+r.cantidad+`/`+n.meta+` · +50 pts`,3600)}var vu=ms(gu,e=>{e<3&&(zl=e),wu(`objetivo`,e)},_u),yu=Y(`bandera`),bu,xu=Qo(J(`logro`),mu,e=>wu(`objetivo`,e));function Su(){if(!su.matches)return;yu.classList.toggle(`nuevo`,!!bu);let e=vu.metas.filter(e=>e.posibles.length).length+Number(zo(X)),t=Q&&`kind`in Q?Q.premio:null,n=vu.metas.filter(e=>Io(e,t)).length+Number(!!t?.reto)+(t?.distancias.length??0),r=n||e;yu.hidden=X.fin,yu.classList.toggle(`listo`,n>0),yu.querySelector(`span`).textContent=n?`Listo`:e?`Ahora`:bu?`Nuevo`:``,r?yu.dataset.aviso=n?`✓`:``:delete yu.dataset.aviso;let i=bu?` · Nuevo objetivo, `+(bu.ruta===3?X.reto?.titulo:vu.metas[bu.ruta]?.titulo):``;yu.setAttribute(`aria-label`,`Objetivos`+i+(r?` · `+r+(n?` en la vista previa`:r===1?` disponible`:` disponibles`):``))}yu.onclick=()=>wu();function Cu(){let{puntos:e}=X;J(`intro`).hidden=X.moves!==0||!!Q||Zl.currentView!==`map`,vu.actualizar(X,Hl,su.matches||!!X.moves||!!Q,su.matches),J(`score`).innerHTML=`<b>`+e+`</b><small>`+(su.matches?`pts`:`puntos`)+`</small>`,J(`left`).innerHTML=`<span><b>∞</b><small>fichas</small></span>`,Y(`tarea`).title=`Ver puntaje`,Y(`tarea`).setAttribute(`aria-label`,e+` puntos · Fichas ilimitadas · Ver puntaje`)}function wu(e=`objetivo`,t){xu.cerrar(),e===`objetivo`&&(t!==void 0&&t<3&&(zl=t),bu=void 0,Su()),vu.cerrar();let n=Ql.open?Ql.dataset.seccion:void 0;Ql.close(),$l.classList.remove(`postal`),J(`otro`).hidden=!X.moves,J(`lista`).hidden=!1,J(`guardar`).hidden=J(`postal`).hidden=!0,J(`seguir`).textContent=`Seguir jugando`,Hs({foto:Eu,ampliar:Du,partida:X,zona:Hl,imagen:gu,localizar:_u,record:Ll,ruta:zl,abrirRuta:t,metas:X.moves&&vu.metas.length?vu.metas:ls(X),volverMenu:n?()=>{$l.close(),pd(n===`ayuda`?`ayuda`:`principal`)}:void 0,editando:!!Q&&(`sector`in Q||!Q.premio),mostrarHueco:({pieza:e,celda:t,completa:n,vecinas:r,giroDeReto:i,rumbo:a})=>{if(n){Z=e;let n=i??a;n!==void 0&&Kl.restaurar(e,{rumbo:n,rot:0}),Xu(t);let o=X.calcular(t,e,n);$.destacar(o?.distancias[0]?.celdas??o?.recorrido??[t,...r],3200)}else Q&&Ju(),$.destacar([...r,t],4400),fu(`Reservá el hueco para `+d[e],3400);Zl.encuadrarObjetivo(t)},previa:Q&&`kind`in Q?Q.premio:null,elegir:e=>{zl=e}},e)}var Tu;function Eu(){let e=X.nombres.size&&It(X.board,`lago`)[0],t=e?X.lago(e)?.nombre:``,n=[Hl,Vl,Ul,t].join(`/`);if(Tu?.mapa===X.board&&Tu.ambiente===n)return Tu.foto;let r=$.postal(t||Ml,X.puntos+` puntos · `+(Vl?`Invierno`:Hl===`lacar`?`Otoño`:`Verano`),X.fin||X.infinito,X.estrellas);return Tu={mapa:X.board,ambiente:n,foto:r},r}function Du(){Vs(),Q&&Ju();let e=J(`guardar`),t=J(`postal`);t.src=e.href=Eu(),Y(`atras`).hidden=!1,Y(`atras`).onclick=()=>wu(`puntaje`),e.download=Ml.replace(/\s+/g,`-`)+`-`+X.puntos+`.jpg`,$l.classList.add(`postal`),t.hidden=e.hidden=!1,J(`otro`).hidden=J(`lista`).hidden=J(`otra`).hidden=J(`repetir`).hidden=!0,J(`titulo`).textContent=`Tu postal`,J(`seguir`).textContent=`Volver al mapa`,$l.scrollTop=0}function Ou(){let e=new Set,t=new Map,n=X.abiertos.filter(n=>{let r=X.calcular(n,Z,ql(Z).rumbo);if(r){let i=r.impedida?Oe(X,n,Z,r.giro)===void 0?-1:0:r.puntos;t.set(G(n),i),r.cierre&&e.add(G(n))}return!!r});$.opciones(n,t,S(X.patron(Z))||X.estricto&&Z===`lago`?ie(Z,X.patron(Z)):void 0,e)}function ku(e,t){return`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-width="3.6">`+s(e,t).map(e=>{let t=e*Math.PI/3,n=12+10*Math.cos(t),r=12-10*Math.sin(t);return`<path d="M12 12L`+n+` `+r+`"/>`}).join(``)+`<circle cx="12" cy="12" r="`+(e===`acceso`?4.6:2.4)+`" stroke="none" fill="currentColor"/></svg>`}var Au=es(J(`opcionesPlaza`),e=>{Q&&`kind`in Q&&Q.kind===`soto`&&Q.design!==e&&(Q.design=e,Q.premio&&Wl.set(`soto`,e),pr.play(`rotate`),qu())});function ju(e){return e===`soto`&&Q&&`kind`in Q&&Q.kind===e&&Q.premio?Q.design:Gl(e)}var Mu=[`Glorieta`,`Cívico`,`Lanín`,`Capilla`,`Estanque`,`Estación`,`Pabellón`,`Reloj`,`Jardín`,`Salón`,`Galería`,`Juegos`,`Cancha`,`Escuela`];function Nu(e){return X.infinito?St(pt(e).map(e=>X.board.get(e)),X.board):void 0}function Pu(){if(!X.infinito||!X.mano.includes(`pradera`))return;let e=!1;for(let t of X.abiertos){let n=Nu(t);if(n?.agua.length)return`ribera`;n&&(e=!0)}if(e)return`empalme`}function Fu(e,t){if(!X.infinito)return``;let n=pt(e).map(e=>X.board.get(e)),{ocupados:r,agua:i,caminos:a}=yt(n);if(r<3)return``;if(St(n,X.board))return Iu();let o=l(X,e,t,Kl);return o?`Probá `+(uu.get(o.tipo)?.querySelector(`span`)?.textContent||d[o.tipo])+(o.girar?` y girá`:``):r<6?``:i.length?`Esperá un Lago abierto`:a.length===1?`Buscá un acceso`:a.length===2?a[1]-a[0]===3?`Buscá una recta`:`Buscá una curva`:a.length?`Buscá un cruce`:`Buscá una ficha sin salidas`}function Iu(){let e=Pu();return e===`ribera`?`Probá con Ribera`:e?`Probá con Empalme`:`Esperá una Pradera`}function Lu(){!X.fin&&!X.mano.includes(Z)&&(Z=X.mano[0]);let e=J(`pieces`);ad();for(let e of X.mano){let t=uu.get(e),n=X.patron(e),{rumbo:r,rot:i}=ql(e),a=r??F(n),o=ju(e);if(e===`soto`){let n=t.querySelector(`span`),r=ee[o];n.textContent=Q&&`kind`in Q&&Q.kind===e?!su.matches&&r.length<=13?r:Mu[o]:d[e],n.style.fontSize=su.matches?`clamp(11px, var(--card) / 5.8, 14px)`:`min(16px, var(--card) / 6.9)`}let s=e===`pradera`?Pu():void 0,c=s===`ribera`?`Ribera`:s===`empalme`?`Empalme`:``;e===`monte`&&(t.querySelector(`span`).textContent=n===`deshielo`?`Deshielo`:d[e]),e===`pradera`&&(t.querySelector(`span`).textContent=c||d[e]);let l=e===`pueblo`?X.semillaCasas():void 0,u=[Hl,n,s,a,i,o,l].join(`-`),f=t.querySelector(`canvas`);if(t.dataset.llave!==u){t.dispatchEvent(new Event(`actualizar`)),Kn(f,e,Hl,s??n,a,s?0:i,o,l),t.dataset.llave=u,t.dataset.miniatura=f.toDataURL();let r=s===`ribera`?`Ribera · Une agua y camino`:s===`empalme`?`Empalme rural`:ue(e,n);e===`bosque`&&(t.querySelector(`span`).textContent=o<=5?yn(o):`Mixto`);let c=e===`bosque`?yn(o):e===`soto`?ee[o]:``;t.setAttribute(`aria-label`,d[e]+(c?` · `+c:``)+(r?` · `+r:n===`libre`?` · Sin salidas`:``)),t.title=t.getAttribute(`aria-label`)}let p=t.querySelector(`i`);p.hidden=!s&&!S(n),p.hidden||(p.dataset.red=s===`ribera`?`agua`:ie(e,n),p.dataset.dibujo!==u&&(p.innerHTML=s===`ribera`?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M3 16q2 3 5 0t5 0 6 0M3 20q2 3 5 0t5 0 6 0"/><path d="M2 12q10-16 20 0M6 8v4m12-4v4" stroke="#ffe39a"/></svg>`:ku(s?`cruce`:n,a),p.dataset.dibujo=u))}e.dataset.actual!==X.mano.join(`-`)&&(e.replaceChildren(...X.mano.map(e=>uu.get(e))),e.dataset.actual=X.mano.join(`-`));for(let[e,t]of uu)t.setAttribute(`aria-pressed`,String(e===Z)),t.title=t.getAttribute(`aria-label`)+(e===Z&&!su.matches?` · Tocá de nuevo para girar`:``),t.classList.toggle(`nueva`,X.nuevas.includes(e))}var Ru=J(`game`),zu,Bu,Vu=!1;function Hu(){zu=Bu=void 0,Vu=!1,delete Ru.dataset.cursor,delete Ru.dataset.vista,$.quitarFoco()}function Uu(e){if(!zu||!Vu&&Bu?.visible)return;if(Xl||X.fin||Q||Ql.open||$l.open)return Hu();if(vu.abierto||Zl.busy)return;let{arrastre:t}=zu;if(Vu){Vu=!1;let n=$.pick(zu),r=n?.cell,i=r&&Tt(X.board.get(r)?.def),a=!!i,o=r&&!a&&!!X.calcular(r,Z,ql(Z).rumbo);if(!r||!o&&(!a||t)){t&&(t.hidden=!1),Hu();return}let s=G(r)+`/`+(i??Z)+`/`+(n?.casa?.sector??``);if(Ru.dataset.cursor=o?`colocar`:i&&gt(i)>1?`editar`:`mirar`,Bu?.clave===s){if(Bu.visible)return}else $.quitarFoco(),a&&delete Ru.dataset.vista,t&&(t.hidden=!1),Bu={clave:s,cell:r,tipo:i??Z,casa:n?.casa,ocupada:a,desde:e,visible:!1}}if(!Bu||e-Bu.desde<(Bu.ocupada?135:t?20:48))return;let{cell:n,tipo:r,ocupada:i}=Bu;if(i)$.mirar(n,r,void 0,void 0,Bu.casa);else{let e=X.calcular(n,r,ql(r).rumbo);if(!e)return Hu();Ru.dataset.vista=`true`,$.mirar(n,r,X.preview(n,r,Gl(r,n),ql(r).rumbo,ql(r).rot),e,void 0,Gu(n,r,e)),t&&(t.hidden=!0)}Bu.visible=!0}function Wu(e,t){if(e.pointerType!==`mouse`||!t&&e.buttons)return Hu();zu={x:e.clientX,y:e.clientY,arrastre:t},Vu=!0}Ru.addEventListener(`pointermove`,e=>Wu(e));for(let e of[`pointerleave`,`pointercancel`,`wheel`])Ru.addEventListener(e,Hu);window.addEventListener(`blur`,Hu),window.addEventListener(`keydown`,e=>{/^[123rg]$/i.test(e.key)||Hu()}),document.addEventListener(`visibilitychange`,Hu);function Gu(e,t,n){if(!X.actualizada)return``;if(n.impedida){let r=Oe(X,e,t,n.giro),i=n.aguaCortada&&n.viaCortada?`agua y camino`:n.aguaCortada?`el arroyo`:`el camino`;return r===void 0?Fu(e,t)||(n.anillo?`Cerrá el arroyo con un lago`:n.aguaCortada&&n.viaCortada?`El agua y el camino se cruzan`:n.aguaCortada?`Acá se corta el arroyo`:`Acá se corta el camino`):X.calcular(e,t,r)?.encajes?`Girá para unir `+i:`Girá para dejar paso`}if(n.distancias.length)return $t[n.distancias[0].tipo].titulo+` ✓`;if(n.cierre)return n.cierre.agua.length?`Ribera · Agua y camino`:`Empalme rural`;if(n.hitos.length)return n.hitos[0].titulo+` ✓`;if(n.estrenos.length)return on[n.estrenos[0]].titulo+` ✓`;if(n.pedidos.length)return n.pedidos.length===1?`Pedido ✓`:n.pedidos.length+` pedidos ✓`;if(n.reto&&X.reto)return X.reto.titulo+` ✓`;if(n.recorrido&&X.reto&&n.recorrido.length>X.reto.cantidad)return X.reto.titulo+` · `+n.recorrido.length+`/`+X.reto.meta;if(n.medidas)for(let e of wt){let t=n.medidas[e].cantidad;if(t>X.distancias[e].cantidad)return $t[e].titulo+` · `+(t===5?`Falta el otro caserío`:t+`/5`)}if(n.desembocaduras&&X.estricto)return`Desembocadura`;if(n.patron===`deshielo`)return`Deshielo`;if(n.patron===`vertiente`)return t===`bosque`?`Naciente`:`Poza con arroyo`;let r=n.bloqueados.find(e=>!X.logros[e]),i=se(n.patron);if(i>1&&(r!==void 0||n.cortes))for(let r=0;r<i;r++){if(r===n.giro)continue;let i=X.calcular(e,t,r);if(i?.nuevos||i?.pedidos.length)return`Girá para `+(i.nuevos?on[i.estrenos[0]].titulo:`el pedido`)}if(r===1)return`Faltan calles a la Plaza`;if(r===2)return`Falta calle al Muelle`;if(r!==void 0)return`Corte en el trío`;if(n.puente)return`Enlace doble`;if(n.avanceMapa&&t!==`soto`){let{zona:e,total:t,meta:r}=n.avanceMapa;return ot[e]+` · `+t+`/`+r}return X.infinito&&t===`lago`&&n.tamano>1?`Lago · `+n.tamano+` fichas`:t===`pueblo`&&n.paisaje?`Barrio · +`+n.paisaje+` pts`:n.patron===`acceso`&&!n.servicios?`Calle al patio`:n.servicios&&!n.cortes?n.servicios===1?`Casa conectada`:n.servicios+` conectadas`:t===`soto`?``:ds(X,t)}function Ku({cell:e,kind:t,design:n,premio:r}){let i=r?X.preview(e,t,n,ql(t).rumbo,ql(t).rot):X.previewDesign(e,n),a=i.get(e);$.sync(i,Hl,[],e),$.propuesta=r??void 0;let o=t===`monte`,s=t===`soto`?z(X.board,X.seed,e):void 0;s&&Au.mostrar(s,n,Hl);let c=s?.modelos,l=c?c.length:o?6:gt(t),u=c?c.indexOf(n):o?Le(a.def.id,n).familia:n%l;J(`perfil`).textContent=c?`Diseño `+(u+1)+`/`+l:$.nombre(e);let f=Y(`reroll`);f.hidden=l===1,f.title=`Otro diseño de `+(r?.patron===`ribera`?`Ribera`:d[t])+` · `+(u+1)+` de `+l,f.setAttribute(`aria-label`,f.title+` · `+$.nombre(e)),f.title+=` (V)`;let p=Y(`cota`);if(p.hidden=!o,o){let e=Math.floor(n/6),t=or(a,i),r=[`Auto`,`Baja`,`Media`,`Alta`];J(`alturaCerro`).textContent=r[e],p.title=`Cambiar altura · `+(e?r[e]:`Automática (`+r[t].toLowerCase()+`)`),p.setAttribute(`aria-label`,p.title),p.dataset.nivel=String(t)}if(!r){Y(`accept`).disabled=i===X.board;let n=X.infinito&&t===`lago`&&X.lago(e);if(n&&n.total>=6){J(`delta`).hidden=!0,ou.hidden=!1,ou.textContent=n.nombre?`Renombrar`:`Poner nombre`;return}J(`delta`).innerHTML=`<b>Diseño</b><small>Sin costo</small>`,su.matches&&t===`soto`&&(J(`delta`).textContent=`Sin costo`),su.matches&&(t===`pueblo`||t===`bosque`)&&(J(`delta`).textContent=$.nombre(e)+` · Sin costo`);return}$.destacar(r.impedida?[]:ut(i,e,r),0);let m=Gu(e,t,r);Yl.classList.toggle(`sugerido`,m.startsWith(`Girá`)),r.reto&&J(`recetas`).querySelector(`.retoPaisaje`)?.classList.add(`lista`);for(let e of r.estrenos)J(`recetas`).children[e%3]?.classList.add(`lista`);for(let e of r.pedidos)J(`recetas`).children[e.ruta]?.classList.add(`lista`);if((X.moves||su.matches)&&Ou(),r.impedida){let e=Y(`accept`);e.disabled=!0,e.title=m,e.setAttribute(`aria-label`,`No encaja · `+m),J(`accion`).textContent=`No encaja`,J(`delta`).textContent=m;return}if(su.matches){let i=r.patron===`ribera`?$.nombre(e):ts(r,m)||(t===`bosque`?yn(n):``);J(`delta`).hidden=!i,J(`delta`).textContent=i,J(`ganancia`).textContent=`+`+r.puntos+` pts`,Y(`accept`).setAttribute(`aria-label`,`Colocar `+(r.cierre?$.nombre(e):d[t])+` · `+r.puntos+` puntos`);return}let h=[...new Set(r.esquinas)].map(e=>on[e].titulo).join(` + `),g=r.cumplidos[0]??r.progreso[0],_=g===void 0?``:Ke[g].titulo+` `+r.regiones[g].cantidad+`/`+Ke[g].meta,v=r.extra?Rl(r.extra):r.cortes?r.cortes===1?`1 corte`:r.cortes+` cortes`:r.cumplidos.length>1?r.cumplidos.length+` regiones`:r.cumplidos.length===1?Ke[r.cumplidos[0]].titulo+` ✓`:r.encajes>1?r.encajes+` enlaces`:r.fusion?`Fusión`:_||(r.encajes?`Encaje`:r.paisaje?`Paisaje`:r.esquinas.length>1?r.esquinas.length+` tríos`:h||os(a,i)||(r.iguales?r.iguales+(r.iguales===1?` unión`:` uniones`):d[t])),y=m?m+(r.extra?` · `+Rl(r.extra):``):v;J(`delta`).innerHTML=`<b>+`+r.puntos+` pts</b><small>`+y+`</small>`}ou.onclick=()=>{if(!Q||!(`kind`in Q)||Q.premio)return;let e=X.lago(Q.cell);if(!e||e.total<6)return;Zl.frenar();let t=Et(`lago`,e.total);J(`tamLago`).textContent=e.total+` fichas · `+t.titulo+` a las `+t.meta,au.value=e.nombre,au.oninput=()=>{let t=au.value.trim();Y(`guardarNombre`).textContent=!t&&e.nombre?`Quitar nombre`:`Guardar`,Y(`guardarNombre`).disabled=t===e.nombre},au.dispatchEvent(new Event(`input`)),iu.showModal(),au.select()},Y(`cancelarNombre`).onclick=()=>iu.close(),J(`formLago`).onsubmit=e=>{e.preventDefault(),Q&&`kind`in Q&&!Q.premio&&X.nombrar(Q.cell,au.value)&&(iu.close(),pr.play(`place`),Ju(),pu())};function qu(){ou.hidden=!0,Q&&`kind`in Q&&Q.kind===`soto`||Au.ocultar(),bu&&X.board!==bu.mapa&&(bu=void 0),(Q||!bu)&&xu.cerrar(),$.invierno=Vl,Lu(),Cu();for(let e of J(`recetas`).querySelectorAll(`.lista`))e.classList.remove(`lista`);Yl.classList.remove(`sugerido`);let e=Q&&`sector`in Q?Q:null;tu.hidden=!!Q;let t=Q&&`kind`in Q&&!Q.premio;J(`pieces`).hidden=X.fin||!!e||!!t||su.matches&&!!Q,J(`result`).hidden=!X.fin,J(`preview`).hidden=!Q,J(`preview`).classList.toggle(`altura`,!!e),J(`preview`).classList.toggle(`impedida`,!!(Q&&`premio`in Q&&Q.premio?.impedida)),J(`dock`).classList.toggle(`editando`,!!Q);let n=Q&&`kind`in Q&&Q.premio?`Colocar`:`Aplicar`;J(`accion`).textContent=n,J(`ganancia`).textContent=``,Y(`accept`).setAttribute(`aria-label`,n),Y(`accept`).title=n;for(let t of[`lower`,`higher`,`count`,`inspect`])J(t).hidden=!e;if(J(`delta`).hidden=!!e,Y(`accept`).disabled=!1,Y(`undo`).disabled=!X.canUndo,Y(`redo`).disabled=!X.canRedo,e){let{cell:t,sector:n,pisos:r,inicial:i}=e;J(`giro`).hidden=J(`reroll`).hidden=J(`cota`).hidden=!0;let a=e.nombre+` · `+r+(r===1?` piso`:` pisos`);J(`count`).textContent=su.matches?a:String(r),J(`count`).title=a,Y(`lower`).disabled=r<=1,Y(`higher`).disabled=r>=4,Y(`accept`).disabled=r===i,$.sync(X.previewFloor(t,n,r),Hl,[],t,n)}else Q&&`kind`in Q?Ku(Q):($.sync(X.board,Hl),!Xl&&!X.fin&&Ou());Su(),Hu()}function Ju(e){Kl.clear(),Wl.clear(),e&&(Z=e.pieza,Wl.set(Z,e.design),Kl.restaurar(Z,e.giro)),Q=null,fu(``),qu()}function Yu(e){if(!X.fin&&X.mano.includes(e)){if(xu.cerrar(),Hu(),Z=e,pr.play(`tap`),fu(``),Q&&`kind`in Q&&!Q.premio&&Ju(),Q&&`kind`in Q){let t=X.calcular(Q.cell,e,ql(e).rumbo);Q=t?{cell:Q.cell,kind:e,design:Gl(e,Q.cell),premio:t}:null,qu()}else Q||(Lu(),Ou());!Q&&e===`pradera`&&Pu()&&fu(`Buscá el aro azul · En otro lugar es Pradera`,2300),su.matches||(!Q&&e===`faro`&&fu(`Faro junto a un lago`),!Q&&e===`linde`&&fu(X.actualizada&&!X.logros[2]?`Puerto · Calle al Muelle junto al Lago`:`Muelle junto a un lago libre`),!Q&&e===`soto`&&fu(X.actualizada&&!X.logros[1]?`Centro · Dos calles hacia la Plaza`:`Plaza junto a las casas`))}}function Xu(e){let t=X.calcular(e,Z,ql(Z).rumbo);if(t)fu(``),Q={cell:e,kind:Z,design:Gl(Z,e),premio:t},pr.play(`tap`),qu();else{pr.play(`no`);let t=Fu(e,Z);if(t)return fu(t);fu(Z===`faro`?`Buscá una orilla libre`:Z===`linde`?`Elegí un lago sin muelle`:Z===`soto`?`Buscá un lugar junto a las casas`:`Tocá un hueco junto al mapa`)}}function Zu(e){Q={nombre:m(e),cell:e.cell,sector:e.sector,inicial:e.pisos,pisos:e.pisos,esquina:e.esquina},fu(``),pr.play(`tap`),qu()}function Qu(e){if(!Q||!(`sector`in Q))return;let t=Q.pisos+e;t<1||t>4||(Q.pisos=t,pr.play(`tap`),qu())}function $u(){if(!Q)return;if(`sector`in Q){X.setFloor(Q.cell,Q.sector,Q.pisos)&&(pr.play(`place`),pu()),Ju();return}let{cell:e,kind:t,design:n,premio:r}=Q;if(!r){X.setDesign(e,n)&&(pr.play(`place`),pu()),Ju();return}if(X.bloqueada(r))return;let i=X.reto,a=Bl,o=ql(t);if(!X.place(e,t,n,o.rumbo,o.rot))return Ju();su.matches&&Jl.set(X.board,{pieza:t,design:t===`monte`?Ae(X.seed,e,n):n,giro:o}),Z=X.mano[0]??`pueblo`,Ju(),pu(),Zl.ajustar(),$.onda(e,t),pr.play(r.reto||r.esquinas.length||r.pedidos.length||r.cumplidos.length||r.hitos.length||r.distancias.length||r.puente?`reward`:`place`);let s=$o(X,r,e,vu.metas,i);matchMedia(`(prefers-reduced-motion: reduce)`).matches||J(`score`).animate([{transform:`scale(1.22)`},{transform:`scale(1)`}],{duration:370});let c=X.cuencas&&wt.find(e=>X.board.cells.size===$t[e].desde&&!X.distancias[e].completo);if(c&&fu(`Nuevo recorrido en Objetivos · `+$t[c].titulo,3900),s){$.celebrar(s.celdas),s.siguiente?(s.siguiente.r<3&&(zl=s.siguiente.r),bu={mapa:X.board,ruta:s.siguiente.r},Su()):s.reto?(bu={mapa:X.board,ruta:3},Su()):r.estrenos.length&&(zl=r.estrenos[0]%3);let e=Bl===a?X.nuevas.length?`Desbloqueaste `+X.nuevas.map(e=>d[e]).join(` y `):r.hitos.some(e=>e.zona===`lago`&&e.meta===6)?`Tocá el lago para nombrarlo`:r.reto&&i&&s.nombres.length===1?`+`+At(i)+` pts`:`+`+r.puntos+` pts`+(r.extra?` · `+Rl(r.extra):``):Bl===7?`Invierno`:`Sello de `+y.find((e,t)=>(Bl^a)&1<<t),t=(Zl.area.top+Zl.area.bottom)*.5,n=s.celdas.reduce((e,t)=>e+Zl.project(Pn(t)).y,0)/s.celdas.length;xu.mostrar(s,e,n<t);return}if(X.reto&&X.reto.desde!==i?.desde&&!X.nuevas.length){bu={mapa:X.board,ruta:3},Su(),xu.presentar(X.reto);return}if(c&&!X.nuevas.length)return;if(su.matches){X.nuevas.length&&fu(`Desbloqueaste `+X.nuevas.map(e=>d[e]).join(` y `));return}let l=[...new Set(r.esquinas.map(e=>on[e].titulo))].join(` + `)||(r.puente?`Enlace doble`:r.servicios===1?`Casa conectada`:r.servicios?r.servicios+` casas conectadas`:``);if(!l&&Z===`linde`&&fu(X.actualizada&&!X.logros[2]?`Puerto · Calle al Muelle junto al Lago`:`Muelle junto a un lago libre`),!l&&Z===`faro`&&fu(`Faro junto a un lago`),!l&&Z===`soto`&&fu(X.actualizada&&!X.logros[1]?`Centro · Dos calles hacia la Plaza`:`Plaza junto a las casas`),l&&!X.nuevas.length&&a===Bl&&fu(l+` +`+r.puntos+` pts`+(r.extra?` · `+Rl(r.extra):``)),X.nuevas.length){let e=X.nuevas.map(e=>d[e]).join(` y `);fu((l?l+` → `:`Nueva ficha · `)+e+(r.extra?` · `+Rl(r.extra):``),3200)}if(!l&&(r.fusion||r.progreso.length)){let e=r.progreso[0];fu(r.fusion?`Fusión · +`+r.puntos+` pts`:Ke[e].titulo+` · `+X.regiones[e].cantidad+`/`+Ke[e].meta,1450)}}function ed(){if(Q)return Ju();let e=su.matches?Jl.get(X.board):void 0;X.undo()&&(Z=X.mano[0],pr.play(`undo`),Ju(e),X.moves||Zl.map(),pu())}function td(){Zl.frenar(),Ql.close(),$l.close(),xu.cerrar(),vu.cerrar(),Hu(),Q=null,fu(``),nu.hidden=!0,Y(`show`).hidden=!0,Nl=!1,cancelAnimationFrame(Fl),Pl()}function nd(){Ql.close(),$l.close(),X=kt.infinita(X.seed,X.reparto),zl=0,Z=X.mano[0],Ju(),pu(),Zl.map(),pr.play(`rotate`)}function rd(e,t){let n,r,i=!1,a=(e,a)=>{if(!n||e.pointerId!==n.pointer)return;let o=n;if(n=void 0,!r)return;r.remove(),r=void 0,i=!0;let s=!a&&document.elementFromPoint(e.clientX,e.clientY)===Ru?$.pick({x:e.clientX,y:e.clientY}):null;s&&(!su.matches||s.marcada)&&X.calcular(s.cell,t)?Xu(s.cell):(Z=o.prev,Q=o.plan,qu())};e.onpointerdown=t=>{t.isPrimary&&t.button===0&&!X.fin&&(i=!1,n={pointer:t.pointerId,x:t.clientX,y:t.clientY,prev:Z,plan:Q},e.setPointerCapture(t.pointerId))},e.onpointermove=i=>{if(!n||n.pointer!==i.pointerId)return;let a=i.clientX,o=i.clientY;if(!r){if(Math.hypot(a-n.x,o-n.y)<10)return;Q&&(Q=null,qu()),Yu(t),fu(``),r=document.createElement(`img`),r.className=`volando`,r.src=e.dataset.miniatura??lu.get(t),r.alt=``,document.body.append(r)}i.pointerType===`mouse`&&Wu(i,r),r.style.transform=`translate(`+a+`px,`+o+`px) translate(-50%,-106%)`},e.onpointerup=e=>a(e,!1),e.onpointercancel=e.onlostpointercapture=e=>a(e,!0),document.addEventListener(`pointerdown`,t=>{if(n&&t.pointerId!==n.pointer){let r=n.pointer;e.hasPointerCapture(r)&&e.releasePointerCapture(r),i=!0,t.pointerType===`touch`&&(t.preventDefault(),t.stopPropagation())}},!0),e.onclick=e=>{i&&e.detail!==0||(t===Z&&!su.matches?od(e.shiftKey?-1:1):Yu(t))}}for(let e of Object.keys(d)){let t=document.createElement(`canvas`);Kn(t,e,Hl),lu.set(e,t.toDataURL());let n=document.createElement(`button`);n.id=e,n.append(t);let r=document.createElement(`span`);r.textContent=d[e],n.append(r);let i=document.createElement(`i`);i.className=`traza`,i.setAttribute(`aria-hidden`,`true`),i.hidden=!0,n.append(i),n.dataset.llave=Hl+`-`,Zn(n,t,e,()=>Hl,()=>e===`pradera`?Pu()??X.patron(e):X.patron(e),()=>ql(e).rumbo,()=>ql(e).rot,()=>ju(e),()=>e===`pueblo`?X.semillaCasas():void 0),rd(n,e),uu.set(e,n)}for(let e of eu)Y(e).innerHTML=jl[e],Y(e).onclick=()=>{pr.play(`tap`),Zl[e]()};for(let[e,t]of Object.entries({menu:U(`menu`),undo:U(`undo`),lower:U(`minus`),higher:U(`plus`),cancel:U(`close`),accept:U(`check`)+`<span class="soloMovil" id="accion"></span><span class="soloMovil" id="ganancia"></span>`,reroll:U(`dice`)+`<span id="perfil"></span>`,close:U(`close`),volver:U(`close`),inspect:jl.inspect,light:jl.tarde,hide:jl.hide,show:jl.hide,redo:U(`undo`)+`Rehacer`}))Y(e).innerHTML=t;for(let e of Array.from(document.querySelectorAll(`button[aria-label]`)))e.title=e.getAttribute(`aria-label`);Y(`light`).onclick=()=>{Ul=Ul===`tarde`?`noche`:Ul===`noche`?`dia`:`tarde`,Y(`light`).innerHTML=jl[Ul],document.body.dataset.light=Ul,$.setLight(Ul),pr.play(`rotate`)},Y(`undo`).onclick=ed,Y(`redo`).onclick=()=>{X.redo()&&(pu(),Ju(),pr.play(`place`),Zl.ajustar()),Ql.close()},Y(`lower`).onclick=()=>Qu(-1),Y(`higher`).onclick=()=>Qu(1),Y(`inspect`).onclick=()=>$.zoomCasa();function id(e,t=1){if(!(!Q||!(`kind`in Q)||gt(Q.kind)<2||e&&Q.kind!==`monte`)){if(Q.kind===`soto`){let e=z(X.board,X.seed,Q.cell).modelos;Q.design=e[(e.indexOf(Q.design)+t+e.length)%e.length]}else Q.design=e?et(Q.design):at(Q.kind,Q.design,t);Q.premio&&Wl.set(Q.kind,Q.kind===`monte`?Ae(X.seed,Q.cell,Q.design):Q.design),pr.play(`rotate`),qu()}}Y(`reroll`).onclick=e=>id(!1,e.shiftKey?-1:1);function ad(){if(Yl.hidden=X.fin||!(!Q||`kind`in Q&&Q.premio),Yl.hidden)return;if(!Q&&su.matches)Yl.parentElement!==tu&&tu.append(Yl);else{let e=J(Q?`cota`:`hide`);Yl.nextElementSibling!==e&&e.before(Yl)}let e=Q&&`kind`in Q?Q.premio:null,{pasos:t,indice:n}=Kl.leer(X,Z,e?.giro);if(e?.cierre){Yl.setAttribute(`aria-label`,`Cambiar diseño conservando las conexiones`),Yl.title=`Cambiar diseño (R)`,Yl.classList.add(`encaja`);return}let r=ue(Z,X.patron(Z))||d[Z],i=n<0?`Sin borde mixto`:n+1+` de `+t,a=`Girar ficha · `+r+` · `+i;Yl.setAttribute(`aria-label`,a),Yl.title=a+` (R / Shift + R)`,Yl.classList.toggle(`encaja`,!!e?.encajes&&!e.cortes),J(`marcaGiro`).setAttribute(`transform`,`rotate(`+-60*Math.max(0,n)+` 12 12)`)}function od(e=1){if(X.fin||Xl||Ql.open||$l.open||Q&&(!(`kind`in Q)||!Q.premio))return;let t=zu,n=Q&&`kind`in Q?Q:null;if(n?.premio?.cierre)return id(!1,e);let r=Z===`pueblo`&&X.estricto&&S(X.patron(Z)),i=n?.premio&&(r||n.premio.impedida)?Oe(X,n.cell,Z,n.premio.giro,e):void 0;if(r&&n?.premio&&!n.premio.impedida&&i===void 0)id(!1,e),fu(`Calle fija · Cambiaron las casas`,1400);else if(i===void 0?Kl.girar(X,Z,e,n?.premio?.giro):Kl.restaurar(Z,{rumbo:i,rot:0}),pr.play(`rotate`),fu(``),n?(n.premio=X.calcular(n.cell,Z,ql(Z).rumbo),qu()):(Hu(),Lu(),Ou(),t&&(t.arrastre&&(t.arrastre.src=uu.get(Z).dataset.miniatura),zu=t,Vu=!0)),!matchMedia(`(prefers-reduced-motion: reduce)`).matches){let t={duration:205,easing:`cubic-bezier(.16,.78,.25,1)`};Yl.querySelector(`svg`).animate([{rotate:60*e+`deg`},{rotate:`0deg`}],t),uu.get(Z).querySelector(`canvas`).animate([{rotate:12*e+`deg`,translate:`0 -4px`},{rotate:`0deg`,translate:`0 0`}],t)}}Yl.onclick=e=>od(e.shiftKey?-1:1),Y(`cota`).onclick=()=>id(!0);var sd;J(`dock`).addEventListener(`click`,e=>{su.matches&&e.detail&&(sd&&rs(sd,e)?(e.stopPropagation(),e.preventDefault()):sd=e.target.closest(`#accept, #cancel`)?e:void 0)},!0),Y(`cancel`).onclick=()=>Ju(),Y(`accept`).onclick=$u;function cd(e){Xl=e,nu.hidden=e,Y(`show`).hidden=!e,Ju()}Y(`hide`).onclick=()=>cd(!0),Y(`show`).onclick=()=>cd(!1);function ld(){Y(`sound`).innerHTML=U(pr.active?`audio`:`mute`)+(pr.active?`Silenciar`:`Activar sonido`)}Y(`sound`).onclick=()=>{pr.toggle(),ld()};var ud={principal:`Pausa`,ajustes:`Ajustes`,ayuda:`Cómo jugar`,question:`¿Reiniciar el mapa?`},dd={menuAtras:Al(`<path d="m15 5-7 7 7 7"/>`),reinicio:Al(`<path d="M4 10a8 8 0 1 1 1 6M4 4v6h6"/>`),irInicio:jl.port,rules:yu.querySelector(`svg`).outerHTML,verPuntos:Al(`<path d="m12 2.5 3 6 6.7.9-4.8 4.7 1.1 6.7-6-3.1-6 3.1 1.1-6.7-4.8-4.7 6.7-.9Z"/>`),ajustar:Al(`<path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>`),como:U(`help`)};for(let[e,t]of Object.entries(dd))Y(e).insertAdjacentHTML(`afterbegin`,t);function fd(e){Ql.dataset.seccion=e;for(let t of Object.keys(ud))J(t).hidden=t!==e;J(`menuAtras`).hidden=e===`principal`,J(`nombreJuego`).textContent=ud[e],Ql.scrollTop=0,Ql.open&&J(e===`question`?`back`:`nombreJuego`).focus({preventScroll:!0})}function pd(e=`principal`){Zl.frenar(),xu.cerrar(),vu.cerrar(),hd(),ld();let t=X.objetivosGanados.length;J(`metaMenu`).textContent=t===1?`1 cumplido`:t+` cumplidos`,J(`puntosMenu`).textContent=X.puntos+` pts`,J(`puntosTitulo`).textContent=X.fin?`Resultado`:`Puntaje`,J(`continuar`).innerHTML=Al(`<path fill="currentColor" d="M6 4v16l13-8Z"/>`)+(X.fin?`Ver mi mapa`:`Reanudar`),J(`saved`).textContent=`Guardado local desactivado`,J(`saved`).hidden=ur,Y(`reinicio`).disabled=!X.moves&&!X.canRedo&&!Q,fd(e),Ql.showModal(),J(`nombreJuego`).focus({preventScroll:!0})}function md(){J(`avisoReinicio`).textContent=`Volvés al inicio con el mismo reparto.`,J(`conserva`).textContent=`Se borra este mapa. Conservás tu récord y tus demás partidas.`,J(`reset`).textContent=`Reiniciar`,Y(`reset`).onclick=nd,fd(`question`)}Y(`menu`).onclick=()=>pd(),Y(`continuar`).onclick=Y(`close`).onclick=()=>Ql.close(),Y(`menuAtras`).onclick=Y(`back`).onclick=()=>fd(`principal`),Y(`reinicio`).onclick=md,Y(`irInicio`).onclick=Y(`inicioFinal`).onclick=td,Y(`ajustar`).onclick=()=>fd(`ajustes`),Y(`como`).onclick=()=>{let e=(e,t,n)=>`<div><span aria-hidden="true">`+e+`</span><span><b>`+t+`</b>`+n+`</span></div>`;J(`gestos`).innerHTML=e(mu(`bosque`),`Probá una ficha`,su.matches?`Tocá un + y confirmá con Colocar.`:`Elegí un hueco y confirmá con otro clic.`)+e(U(`turn`),su.matches?`Girá la ficha`:`Girá con R`,X.trazado?`Uní caminos con caminos y agua con agua.`:`Acomodá la ficha antes de colocarla.`)+e(U(`agua`),`Ribera`,`En huecos difíciles, la Pradera une agua y camino o completa un empalme de calles.`)+e(U(`dice`),su.matches?`Cambiá el diseño`:`Cambiá el diseño con V`,`El dado conserva las conexiones.`)+e(dd.rules,`Mirá los objetivos`,su.matches?`La bandera muestra qué te falta.`:`Abrí una ruta para ver qué te falta.`)+e(U(`orbit`),`Mové el mapa`,su.matches?`Arrastrá con un dedo. Con dos, girá o acercá.`:`Arrastrá o usá WASD. Con Ctrl + arrastre, girá e incliná la cámara. Usá la rueda para el zoom.`),fd(`ayuda`)},Y(`practicaMenu`).onclick=()=>wu(`practica`),Ql.oncancel=e=>{Ql.dataset.seccion!==`principal`&&(e.preventDefault(),fd(`principal`))};function hd(){for(let e of[`bariloche`,`lacar`,`invierno`])Y(e).setAttribute(`aria-pressed`,String((Vl?`invierno`:Hl)===e));Y(`invierno`).disabled=Bl!==7;let e=y.filter((e,t)=>Bl&1<<t).length;Y(`invierno`).innerHTML=Bl===7?`Invierno`:`Invierno<small>`+e+`/3 sellos</small>`}for(let e of[`bariloche`,`lacar`,`invierno`])Y(e).onclick=()=>{if(Ql.close(),Vl=e===`invierno`,e!==`invierno`){Hl=e;for(let e of[`bosque`,`monte`,`turbal`,`pradera`]){let t=document.createElement(`canvas`);Kn(t,e,Hl),lu.set(e,t.toDataURL())}lr(`follaje`,e)}lr(`estacion`,e),qu()};for(let e of[`tarea`,`result`,`verPuntos`])Y(e).onclick=()=>wu(`puntaje`);Y(`rules`).onclick=()=>wu(),Y(`otro`).onclick=Du,Y(`seguir`).onclick=Y(`volver`).onclick=()=>$l.close();for(let e of[Ql,$l])e.onclick=t=>{if(t.target!==e)return;let n=e.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&e.close()};function gd(e){if(Xl||X.fin||Ql.open||$l.open||vu.abierto)return;let t=$.pick(e);if(!t){Q?Ju():fu(`Elegí un espacio marcado`);return}if(Q&&`sector`in Q){t.casa?.esquina===Q.esquina?Qu(1):Ju();return}if(Q&&!Q.premio&&G(t.cell)!==G(Q.cell))return Ju();let r=ns(su.matches,!!t.marcada,!!Q&&G(t.cell)===G(Q.cell));if(r!==`conservar`){if(r===`confirmar`)return $u();if(X.board.get(t.cell)){if(Q)Ju();else if(t.casa)Zu(t.casa);else{let e=X.board.get(t.cell),r=Tt(e.def);if(gt(r)===1)return fu(d[r]);Q={cell:t.cell,kind:r,design:n(e.def),premio:null},fu(``),pr.play(`tap`),qu()}}else{if(r===`sin marca`&&!Nu(t.cell))return fu(Fu(t.cell,Z)||`Tocá un + para probar`,1800);Xu(t.cell)}}}Zl.bind(Ru,gd,e=>{if(!su.matches)return!1;gd(e)}),addEventListener(`keyup`,e=>Zl.tecla(e.key,!1)),addEventListener(`keydown`,e=>{if(!(!Nl||Ql.open||$l.open||iu.open)&&!(e.isComposing||e.target instanceof HTMLElement&&(e.target.isContentEditable||e.target.matches(`input, textarea, select`)))){if(/^[wasd]$/i.test(e.key)){if(vu.abierto||e.altKey||e.metaKey||e.ctrlKey)return;e.preventDefault(),e.repeat||Zl.tecla(e.key,!0)}else if(vu.abierto&&e.key===`Escape`)vu.cerrar(!0);else if(e.key===`Escape`)Xl?cd(!1):Q?Ju():(e.preventDefault(),pd());else if(!Xl&&(!vu.abierto||e.key!==`Enter`&&e.key!==` `)&&(vu.abierto&&!e.ctrlKey&&!e.metaKey&&/^[123zfrg]$/i.test(e.key)&&vu.cerrar(),e.key===`Enter`&&Q&&(e.target===document.body||e.target===J(`game`)||J(`pieces`).contains(e.target))&&(e.preventDefault(),Y(`accept`).click()),e.key.toLowerCase()===`z`&&(e.preventDefault(),e.shiftKey?Y(`redo`).click():ed()),!e.metaKey&&!e.ctrlKey)){e.altKey||e.repeat||vu.abierto||(/^[rg]$/i.test(e.key)&&(e.preventDefault(),od(e.shiftKey?-1:1)),e.key.toLowerCase()===`v`&&id(!1,e.shiftKey?-1:1),e.key.toLowerCase()===`h`&&id(!0));let t=X.mano[Number(e.key)-1];if(t){let e=zu;Yu(t),e&&!e.arrastre&&!Q&&(zu=e,Vu=!0)}e.key.toLowerCase()===`f`&&Zl.map()}}});function _d(){Nl&&($.resize(innerWidth,innerHeight),Vu=!!zu)}addEventListener(`resize`,_d);function vd(){let e=su.matches;$.compacta=e,document.documentElement.classList.toggle(`movil`,e),Ru.setAttribute(`aria-label`,e?`Tablero. Tocá un + o arrastrá una ficha para probarla. Confirmá con Colocar. Mové el mapa con un dedo. Con dos podés acercar, alejar o girar.`:cu);let t=J(`paisaje`);t.hidden=!e;let n=document.querySelector(`header`);e?(n.append(J(`map`)),t.append(J(`port`),J(`home`),J(`light`),J(`hide`))):(n.append(J(`light`)),J(`views`).append(J(`port`),J(`home`),J(`map`)),tu.append(J(`hide`)))}for(let[e,t]of Object.entries({port:`Barrio`,home:`Cordillera`,light:`Luz`,hide:`Ocultar`})){let n=Y(e);n.dataset.nombre=t,n.addEventListener(`click`,()=>{Ql.open&&Ql.close()})}su.addEventListener(`change`,()=>{vd(),Nl&&(qu(),_d())}),vd();function yd(e,t,n){Pl=t,Nl=!0,X=e,Il=n,X.actualizarReparto(),zl=0,Z=X.mano[0]??`pueblo`,Ll=Number(dr(fr(`infinito`)))||0,Xl=!1,bu=void 0,Tu=void 0,bd=void 0,nu.hidden=!1,_d(),Ju(),Zl.map(),pu(),Fl=requestAnimationFrame(wd),J(`game`).focus({preventScroll:!0})}var bd,xd=0,Sd=Y(`map`),Cd=Sd.title;function wd(e){if(Ql.open||$l.open||vu.abierto||iu.open?Zl.frenar():Zl.avanzar(e),Uu(e),$.frame(e),ru.actualizar(X.board,X.nombres,!Xl&&!Ql.open&&!$l.open&&!vu.abierto&&!Q&&!iu.open,$.marcas),xd!==$.fueraDeVista&&(xd=$.fueraDeVista,Sd.toggleAttribute(`data-fuera`,xd>0),Sd.title=Cd+(xd?` · `+xd+(xd===1?` opción fuera de vista`:` opciones fuera de vista`):``),Sd.setAttribute(`aria-label`,Sd.title)),bd!==Zl.currentView){bd=Zl.currentView;for(let e of eu)Y(e).setAttribute(`aria-pressed`,String(e===bd));J(`intro`).hidden=X.moves!==0||!!Q||bd!==`map`}Fl=requestAnimationFrame(wd)}export{yd as mostrarJuego};