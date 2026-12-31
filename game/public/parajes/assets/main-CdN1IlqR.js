import{$ as e,$i as t,$n as n,$r as r,$t as i,Ai as a,Ar as o,At as s,Bi as c,Bt as l,Ci as u,Cr as d,Ct as f,Di as p,Dr as m,Dt as h,Ei as g,Er as _,Et as v,Fi as y,Ft as b,Gi as x,Gr as S,Gt as C,Hi as w,Hn as T,Hr as E,Ht as D,I as O,Ii as k,Ji as A,Jn as ee,Jr as j,Jt as te,Ki as M,Kn as ne,Kr as N,Kt as P,Li as re,Lr as ie,Mi as F,Mr as ae,Ni as oe,Nr as I,Nt as se,O as ce,Oi as le,Or as ue,Ot as de,Pr as fe,Pt as pe,Q as me,Qi as he,Qr as ge,Qt as _e,Ri as ve,Rt as ye,Si as be,Sr as xe,St as Se,Ti as Ce,Tr as we,Tt as Te,Ui as Ee,Un as De,Ur as Oe,Ut as ke,Vi as Ae,Vn as je,Vt as Me,W as L,Wi as Ne,Wn as Pe,Wr as Fe,Wt as R,Xi as Ie,Xr as z,Xt as B,Yr as Le,Yt as Re,Zi as ze,Zr as Be,Zt as Ve,_ as He,_i as Ue,_r as We,_t as Ge,a as Ke,ai as qe,ar as Je,bi as Ye,br as Xe,bt as Ze,c as Qe,ci as $e,cr as et,ct as tt,d as V,di as nt,dn as rt,dr as it,ei as at,en as ot,er as st,fi as ct,g as lt,gi as ut,gr as dt,gt as ft,hi as pt,hr as mt,ht,i as gt,ia as _t,ii as vt,in as yt,ir as bt,ji as xt,jr as St,jt as Ct,k as wt,ki as H,kr as Tt,kt as Et,l as Dt,li as Ot,lr as kt,lt as At,m as jt,mi as Mt,mr as Nt,mt as U,n as Pt,na as Ft,ni as It,nn as Lt,nr as Rt,o as zt,oa as Bt,oi as Vt,on as Ht,or as Ut,ot as Wt,p as Gt,pi as Kt,pr as qt,pt as Jt,qi as Yt,qn as Xt,qr as Zt,qt as Qt,ri as $t,rn as en,rt as tn,sa as nn,si as rn,t as an,ta as on,ti as sn,tn as cn,tr as ln,u as un,ui as dn,un as fn,ut as pn,v as mn,vi as hn,vr as W,vt as gn,wi as _n,wr as vn,wt as yn,xi as bn,xr as xn,xt as Sn,y as Cn,yi as wn,yr as Tn,yt as En,z as Dn,zi as On,zt as kn}from"./partida-Bk69_YMl.js";import{a as An,c as jn,i as Mn,l as Nn,n as Pn,o as Fn,r as In,s as Ln,t as Rn}from"./index-Dy1A-lDy.js";import{$ as zn,A as Bn,B as Vn,C as Hn,D as Un,E as Wn,F as Gn,G as Kn,H as qn,I as Jn,J as Yn,K as Xn,L as Zn,M as Qn,N as $n,O as er,P as tr,Q as nr,R as rr,S as ir,T as ar,U as or,V as sr,W as cr,X as lr,Y as ur,Z as dr,_ as fr,b as pr,c as mr,et as hr,f as gr,g as _r,h as vr,i as yr,j as br,k as xr,l as Sr,m as Cr,n as wr,o as Tr,p as Er,q as Dr,r as Or,s as kr,t as Ar,u as jr,w as Mr,x as Nr,y as Pr,z as Fr}from"./costa-8saMc7gu.js";function Ir(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Lr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},Rr={basic:{uniforms:St([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:St([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:St([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:St([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:St([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:St([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:St([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:St([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:St([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:St([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:St([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:St([K.common,K.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:St([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};Rr.physical={uniforms:St([Rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var zr={r:0,b:0,g:0},Br=new C,Vr=new R;Vr.set(-1,0,0,0,1,0,0,0,1);function Hr(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(l===void 0&&(l=new P(new tt(1,1,1),new Rt({name:`BackgroundCubeMaterial`,uniforms:d(Rr.backgroundCube.uniforms),vertexShader:Rr.backgroundCube.vertexShader,fragmentShader:Rr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Br.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vr),l.material.toneMapped=ht.getTransfer(i.colorSpace)!==st,(u!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new P(new yt(2,2),new Rt({name:`BackgroundMaterial`,uniforms:d(Rr.background.uniforms),vertexShader:Rr.background.vertexShader,fragmentShader:Rr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ht.getTransfer(i.colorSpace)!==st,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||f!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(zr,Tt(e)),n.buffers.color.setClear(zr.r,zr.g,zr.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:h,addToRenderList:g,dispose:v}}function Ur(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Wr(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Gr(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Kr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new en,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var qr=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tt(5,5,5),i=new Rt({name:`CubemapFromEquirect`,uniforms:d(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new P(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=kn),new ft(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Jr=256,Yr=3,Xr=20,Zr=256,Qr=16,$r=3,ei=new W,ti=new U,ni=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ft(1,10,null),this._boxMesh=new P(new tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ei}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ti));let h=new ft(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=li(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ci(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jr,m(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Jr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ri(e,!1,!1),n=Math.log2(e)-Yr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ri(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=li()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ci()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ai(),this._integrationMaterial=oi());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Qr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-$r)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Zr*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=si());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ri(e,t,n){return new qr(e,{minFilter:l,generateMipmaps:t,type:pe,colorSpace:D,depthBuffer:n})}function ii(e,t,n){return new Rt({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ai(){return ii(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zr}u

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
	`)}function oi(){return ii(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qr}},`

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
	`)}function si(){return ii(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xr}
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
	`)}function ci(){return ii(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function li(){return ii(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ui(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new qr(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ni(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ni(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function di(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fi(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ut:Je)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function pi(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function mi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:_(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function hi(e,t,n){let r=new WeakMap,i=new Tn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ze(h,p,m,u);g.type=Et,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new We(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function gi(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var _i={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vi(e,t,n,r,i,a){let o=new xn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pn;u.setAttribute(`position`,new de([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new de([0,2,0,0,2,0],2));let d=new De({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new P(u,d),m=new cn(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new xn(t,n,{type:pe,depthBuffer:!1,stencilBuffer:!1}),c=new xn(t,n,{type:pe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yn(t,n),a===!0&&(l.format=f,l.type=it)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},ht.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_i[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var yi=new bt,bi=new yn(1,1),xi=new Ge(1),Si=new Ze,Ci=new En,wi=new gn,Ti=[],Ei=[],Di=new Float32Array(16),Oi=new Float32Array(9),ki=new Float32Array(4);function Ai(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ti[i];if(a===void 0&&(a=new Float32Array(i),Ti[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ji(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Mi(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ni(e,t){let n=Ei[t];n===void 0&&(n=new Int32Array(t),Ei[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Pi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Fi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ji(n,t))return;e.uniform2fv(this.addr,t),Mi(n,t)}}function Ii(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ji(n,t))return;e.uniform3fv(this.addr,t),Mi(n,t)}}function Li(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ji(n,t))return;e.uniform4fv(this.addr,t),Mi(n,t)}}function Ri(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ji(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mi(n,t)}else{if(ji(n,r))return;ki.set(r),e.uniformMatrix2fv(this.addr,!1,ki),Mi(n,r)}}function zi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ji(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mi(n,t)}else{if(ji(n,r))return;Oi.set(r),e.uniformMatrix3fv(this.addr,!1,Oi),Mi(n,r)}}function Bi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ji(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mi(n,t)}else{if(ji(n,r))return;Di.set(r),e.uniformMatrix4fv(this.addr,!1,Di),Mi(n,r)}}function Vi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Hi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ji(n,t))return;e.uniform2iv(this.addr,t),Mi(n,t)}}function Ui(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ji(n,t))return;e.uniform3iv(this.addr,t),Mi(n,t)}}function Wi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ji(n,t))return;e.uniform4iv(this.addr,t),Mi(n,t)}}function Gi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ki(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ji(n,t))return;e.uniform2uiv(this.addr,t),Mi(n,t)}}function qi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ji(n,t))return;e.uniform3uiv(this.addr,t),Mi(n,t)}}function Ji(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ji(n,t))return;e.uniform4uiv(this.addr,t),Mi(n,t)}}function Yi(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Xi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Yi(bi):yi,n.setTexture2D(t||a,i)}function Zi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ci,i)}function Qi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Yi(xi):wi,n.setTextureCube(t||a,i)}function $i(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Si,i)}function ea(e){switch(e){case 5126:return Pi;case 35664:return Fi;case 35665:return Ii;case 35666:return Li;case 35674:return Ri;case 35675:return zi;case 35676:return Bi;case 5124:case 35670:return Vi;case 35667:case 35671:return Hi;case 35668:case 35672:return Ui;case 35669:case 35673:return Wi;case 5125:return Gi;case 36294:return Ki;case 36295:return qi;case 36296:return Ji;case 35678:case 36198:case 36298:case 36306:case 35682:return Xi;case 35679:case 36299:case 36307:return Zi;case 35680:case 36300:case 36308:case 36293:return Qi;case 36289:case 36303:case 36311:case 36292:return $i}}function ta(e,t){e.uniform1fv(this.addr,t)}function na(e,t){let n=Ai(t,this.size,2);e.uniform2fv(this.addr,n)}function ra(e,t){let n=Ai(t,this.size,3);e.uniform3fv(this.addr,n)}function ia(e,t){let n=Ai(t,this.size,4);e.uniform4fv(this.addr,n)}function aa(e,t){let n=Ai(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function oa(e,t){let n=Ai(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sa(e,t){let n=Ai(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ca(e,t){e.uniform1iv(this.addr,t)}function la(e,t){e.uniform2iv(this.addr,t)}function ua(e,t){e.uniform3iv(this.addr,t)}function da(e,t){e.uniform4iv(this.addr,t)}function fa(e,t){e.uniform1uiv(this.addr,t)}function pa(e,t){e.uniform2uiv(this.addr,t)}function ma(e,t){e.uniform3uiv(this.addr,t)}function ha(e,t){e.uniform4uiv(this.addr,t)}function ga(e,t,n){let r=this.cache,i=t.length,a=Ni(n,i);ji(r,a)||(e.uniform1iv(this.addr,a),Mi(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Yi(bi):yi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _a(e,t,n){let r=this.cache,i=t.length,a=Ni(n,i);ji(r,a)||(e.uniform1iv(this.addr,a),Mi(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ci,a[e])}function va(e,t,n){let r=this.cache,i=t.length,a=Ni(n,i);ji(r,a)||(e.uniform1iv(this.addr,a),Mi(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Yi(xi):wi;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ya(e,t,n){let r=this.cache,i=t.length,a=Ni(n,i);ji(r,a)||(e.uniform1iv(this.addr,a),Mi(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Si,a[e])}function ba(e){switch(e){case 5126:return ta;case 35664:return na;case 35665:return ra;case 35666:return ia;case 35674:return aa;case 35675:return oa;case 35676:return sa;case 5124:case 35670:return ca;case 35667:case 35671:return la;case 35668:case 35672:return ua;case 35669:case 35673:return da;case 5125:return fa;case 36294:return pa;case 36295:return ma;case 36296:return ha;case 35678:case 36198:case 36298:case 36306:case 35682:return ga;case 35679:case 36299:case 36307:return _a;case 35680:case 36300:case 36308:case 36293:return va;case 36289:case 36303:case 36311:case 36292:return ya}}var xa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ea(t.type)}},Sa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ba(t.type)}},Ca=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wa=/(\w+)(\])?(\[|\.)?/g;function Ta(e,t){e.seq.push(t),e.map[t.id]=t}function Ea(e,t,n){let r=e.name,i=r.length;for(wa.lastIndex=0;;){let a=wa.exec(r),o=wa.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ta(n,l===void 0?new xa(s,e,t):new Sa(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ca(s),Ta(n,e)),n=e}}}var Da=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ea(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Oa(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ka=37297,Aa=0;function ja(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ma=new R;function Na(e){ht._getMatrix(Ma,ht.workingColorSpace,e);let t=`mat3( ${Ma.elements.map(e=>e.toFixed(4))} )`;switch(ht.getTransfer(e)){case ke:return[t,`LinearTransferOETF`];case st:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Pa(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ja(e.getShaderSource(t),r)}return i}function Fa(e,t){let n=Na(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ia={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function La(e,t){let n=Ia[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ra=new W;function za(){return ht.getLuminanceCoefficients(Ra),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ra.x.toFixed(4)}, ${Ra.y.toFixed(4)}, ${Ra.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ba(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ua).join(`
`)}function Va(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ha(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ua(e){return e!==``}function Wa(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ga(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ka=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(e){return e.replace(Ka,Ja)}function Ja(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return qa(n)}var Ya=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xa(e){return e.replace(Ya,Za)}function Za(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Qa(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var $a={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function eo(e){return $a[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var to={302:`ENVMAP_MODE_REFRACTION`};function no(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:to[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ro={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function io(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ro[e.combine]||`ENVMAP_BLENDING_NONE`}function ao(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=eo(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=no(n),d=io(n),f=Ba(n),p=Va(a),m=i.createProgram(),h,g,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ua).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ua).join(`
`),g.length>0&&(g+=`
`)):(h=[Qa(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ua).join(`
`),g=[Qa(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:La(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,Fa(`linearToOutputTexel`,n.outputColorSpace),za(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ua).join(`
`)),o=qa(o),o=Wa(o,n),o=Ga(o,n),s=qa(s),s=Wa(s,n),s=Ga(s,n),o=Xa(o),s=Xa(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let y=v+h+o,b=v+g+s,x=Oa(i,i.VERTEX_SHADER,y),S=Oa(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=Pa(i,x,`vertex`),n=Pa(i,S,`fragment`);_(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new Da(i,m),T=Ha(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ka)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Aa++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var oo=0,so=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new co(e),t.set(e,n)),n}},co=class{constructor(e){this.id=oo++,this.code=e,this.usedTimes=0}};function lo(e){return e===1030||e===37490||e===36285}function uo(e,t,n,r,i,a){let o=new ye,s=new so,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Rr[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,P=N&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,L=!!i.alphaMap,Ne=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,R=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(R=e.toneMapping);let Ie=P?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,z={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:P,envMapMaxLod:P?Ie.length-1:null,envMapSize:P?Ie[0].width:null,aoMap:re,lightMap:ie,bumpMap:F,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&lo(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:Ne,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||L),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&ht.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&ht.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Rr[t];n=et.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ao(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function fo(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function po(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ho(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||po),r.length>1&&r.sort(t||mo),i.length>1&&i.sort(t||mo)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function go(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ho,e.set(t,[i])):n>=r.length?(i=new ho,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function _o(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new U};break;case`SpotLight`:n={position:new W,direction:new W,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function vo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yo=0;function bo(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xo(e){let t=new _o,n=vo(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new C,o=new C;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(bo);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=yo++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function So(e){let t=new xo(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Co(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new So(e),t.set(n,[a])):r>=i.length?(a=new So(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var wo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,To=`uniform sampler2D shadow_pass;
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
}`,Eo=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Do=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Oo=new C,ko=new W,Ao=new W;function jo(e,t,n){let r=new s,i=new We,a=new We,o=new Tn,c=new te,l=new Re,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:wo,fragmentShader:To}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new pn;h.setAttribute(`position`,new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new P(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let m=u.getFrameExtents();i.multiply(m),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/m.x),i.x=a.x*m.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/m.y),i.y=a.y*m.y,u.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=h,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new xn(i.x,i.y,{format:je,type:pe,minFilter:kn,magFilter:kn,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new yn(i.x,i.y,Et),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=Se,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=_e,u.map.depthTexture.magFilter=_e}else l.isPointLight?(u.map=new qr(i.x),u.map.depthTexture=new Ge(i.x,qt)):(u.map=new xn(i.x,i.y),u.map.depthTexture=new yn(i.x,i.y,qt)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=Se,this.type===1?(u.map.depthTexture.compareFunction=h?518:515,u.map.depthTexture.minFilter=kn,u.map.depthTexture.magFilter=kn):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=_e,u.map.depthTexture.magFilter=_e);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let g=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,s);let _=u.camera.layers.mask&4294967294?u.camera.layers:s.layers;for(let t=0;t<g;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ko.setFromMatrixPosition(l.matrixWorld),e.position.copy(ko),Ao.copy(e.position),Ao.add(Eo[t]),e.up.copy(Do[t]),e.lookAt(Ao),e.updateMatrixWorld(),n.makeTranslation(-ko.x,-ko.y,-ko.z),Oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Oo,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=u.getFrustum(t),x(n,s,i,l,_,this.type)}u.isPointLightShadow!==!0&&this.type===3&&y(u,s),u.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,u)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new xn(i.x,i.y,{format:je,type:pe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Mo(e,t){function n(){let t=!1,n=new Tn,r=null,i=new Tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ee[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new U(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,te=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),ne=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),ne=N>=1);let re=null,ie={},F=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Tn().fromArray(F),I=new Tn().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:_(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:_(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:_(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(me[n],me[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ye(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function be(t){t!==A&&(ne&&e.lineWidth(t),A=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(j!==n||te!==r)&&(j=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+M-1),re!==t&&(e.activeTexture(t),re=t)}function we(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+M-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Te(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){_(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){_(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){_(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){_(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){_(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){_(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){_(`WebGLState:`,e)}}function L(){try{e.texStorage3D(...arguments)}catch(e){_(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){_(`WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){_(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function R(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function z(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new U(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,te=null,oe.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Ne,texImage3D:Pe,pixelStorei:R,getParameter:Fe,updateUBOMapping:B,uniformBlockBinding:Le,texStorage2D:Me,texStorage3D:L,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Ie,viewport:z,reset:Re}}function No(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new We,p=new WeakMap,m=new Set,h,g=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):we(`canvas`)}function S(e,t,n){let r=1,i=B(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=x(n,a));let o=t?x(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ke:ht.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function ee(e){te(e.target)}function j(e){M(e.target)}function te(e){e.removeEventListener(`dispose`,ee),A(e),N(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function M(e){e.removeEventListener(`dispose`,j),A(e),re(e)}function ne(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):te(t))}v.clear(),m.clear()}function N(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],s.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function F(){ie=0}function ae(){return ie}function oe(e){ie=e}function se(){let e=ie;return e>=a.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),ie+=1,e}function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&Ie(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function fe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[Xt]:e.REPEAT,[Jt]:e.CLAMP_TO_EDGE,[Ve]:e.MIRRORED_REPEAT},he={[_e]:e.NEAREST,[ot]:e.NEAREST_MIPMAP_NEAREST,[i]:e.NEAREST_MIPMAP_LINEAR,[kn]:e.LINEAR,[Me]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),k(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=ce(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,i,s){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=ye(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=ht.getPrimaries(ht.workingColorSpace),r=i.colorSpace===``?null:ht.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=S(i.image,!1,a.maxTextureSize);t=z(i,t);let r=o.convert(i.format,i.colorSpace),p=o.convert(i.type),h=E(i.internalFormat,r,p,i.normalized,i.colorSpace,i.isVideoTexture);ve(c,i);let g,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,x=O(i,t);if(i.isDepthTexture)h=D(i.format===f,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height),b&&xe(i,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,t.depth);for(let a=0,o=_.length;a<o;a++)if(g=_[a],i.format!==1023){if(r!==null){if(v){if(b){if(i.layerUpdates.size>0){let t=ue(g.width,g.height,i.format,i.type);for(let o of i.layerUpdates){let i=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,g.width,g.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,r,p,g.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,a=_.length;t<a;t++)g=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,t.width,t.height,t.depth),b){if(i.layerUpdates.size>0){let a=ue(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,p,t.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,p,t.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=B(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,h,r,p,g);i.generateMipmaps=!1}else if(v){if(y){let r=B(t);n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,p,t);C(i)&&i.mipmapsAutoUpdate===!0&&w(c),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function Ce(t,i,s){if(i.image.length!==6)return;let c=ye(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ht.getPrimaries(ht.workingColorSpace),r=i.colorSpace===``?null:ht.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let p=i.isCompressedTexture||i.image[0].isCompressedTexture,m=i.image[0]&&i.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=S(i.image[e],!0,a.maxCubemapSize):h[e]=m?i.image[e].image:i.image[e],h[e]=z(i,h[e]);let g=h[0],_=o.convert(i.format,i.colorSpace),v=o.convert(i.type),y=E(i.internalFormat,_,v,i.normalized,i.colorSpace),b=i.isVideoTexture!==!0,x=u.__version===void 0||c===!0,T=l.dataReady,k=O(i,g);ve(e.TEXTURE_CUBE_MAP,i);let A;if(i.isDepthTexture){if(y=D(i.format===f,i.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let a=A[r];i.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(A=i.mipmaps,b&&x){A.length>0&&k++;let t=B(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}C(i)&&i.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function Te(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),R(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;R(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=E(a.internalFormat,s,l,a.normalized,a.colorSpace);R(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):le(i.depthTexture,0);let u=s.__webglTexture,d=Fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)R(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)R(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)De(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?De(i.__webglFramebuffer[0],t,0):De(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ee(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(t,n,i){let a=r.get(t);n!==void 0&&Te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Oe(t)}function je(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&R(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ve(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Te(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Te(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ve(c,o),Te(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),C(o)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ve(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Te(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Te(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Oe(t)}function L(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}}let Ne=[];function Pe(t){if(t.samples>0){if(R(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(Ne.length=0,Ne.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ne.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Fe(e){return Math.min(a.maxSamples,e.samples)}function R(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ie(e){let t=s.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ht.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):_(`WebGLTextures: Unsupported texture color space:`,n)),t}function B(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=se,this.resetTextureUnits=F,this.getTextureUnits=ae,this.setTextureUnits=oe,this.setTexture2D=le,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=Ae,this.setupRenderTarget=je,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=R,this.dispose=ne}function Po(e,t){function n(n,r=``){let i,a=ht.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Fo=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Io=`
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

}`,Lo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new h(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:Fo,fragmentShader:Io,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ro=class extends v{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Lo,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new We,T=null,E=null,D=new Lt;D.viewport=new Tn;let O=new Lt;O.viewport=new Tn;let k=[D,O],A=new Wt,ee=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new xe,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new xe,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new xe,S[e]=t),t.getHandSpace()};function te(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ee=null,j=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?f:Se,a=y.stencil?it:qt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new xn(d.textureWidth,d.textureHeight,{format:fn,type:kt,depthTexture:new yn(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new xn(p.framebufferWidth,p.framebufferHeight,{format:fn,type:kt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(ee!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ee=A.near,j=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;N(A,i);for(let e=0;e<a.length;e++)N(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),P(e,A,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ht*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=k[n];o===void 0&&(o=new Lt,o.layers.enable(n),o.viewport=new Tn,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new h,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let F=new Ir;F.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},zo=new C,Bo=new R;Bo.set(-1,0,0,0,1,0,0,0,1);function Vo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Tt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(zo.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Bo),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ho(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Uo=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wo=null;function Go(){return Wo===null&&(Wo=new Sn(Uo,16,16,je,pe),Wo.name=`DFG_LUT`,Wo.minFilter=kn,Wo.magFilter=kn,Wo.wrapS=Jt,Wo.wrapT=Jt,Wo.generateMipmaps=!1,Wo.needsUpdate=!0),Wo}var Ko=class{constructor(e={}){let{canvas:t=vn(),context:r=null,depth:i=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:g=kt}=e;this.isWebGLRenderer=!0;let v;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=r.getContextAttributes().alpha}else v=c;let y=g,b=new Set([rt,T,ne]),x=new Set([kt,qt,dt,it,Nt,mt]),S=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},D=null,O=null,k=[],A=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,te=!1,M=null,N=null,P=null,re=null;this._outputColorSpace=n;let ie=0,F=0,oe=null,se=-1,ce=null,le=new Tn,ue=new Tn,de=null,fe=new U(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Tn(0,0,he,ge),xe=new Tn(0,0,he,ge),Se=!1,Ce=new s,we=new Ct,Te=!1,Ee=!1,De=new C,Oe=new W,ke=new Tn,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return oe===null?_e:1}let L=r;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,z,B,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Ze,Qe,$e,et;try{let e={alpha:!0,depth:i,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),_(`WebGLRenderer: `+e.message),e}function tt(){Pe=new di(L),Pe.init(),Qe=new Po(L,Pe),Fe=new Gr(L,Pe,e,Qe),R=new Mo(L,Pe),Fe.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),N=L.createFramebuffer(),P=L.createFramebuffer(),re=L.createFramebuffer(),Ie=new mi(L),z=new fo,B=new No(L,Pe,R,z,Fe,Qe,Ie),Le=new ui(j),Re=new Lr(L),$e=new Ur(L,Re),ze=new fi(L,Re,Ie,$e),Be=new gi(L,ze,Re,$e,Ie),Je=new hi(L,Fe,B),Ge=new Kr(z),Ve=new uo(j,Le,Pe,Fe,$e,Ge),He=new Vo(j,z),Ue=new go,We=new Co(Pe),qe=new Hr(j,Le,R,Be,v,d),Ke=new jo(j,Be,Fe),et=new Ho(L,Ie,Fe,R),Ye=new Wr(L,Pe,Ie),Ze=new pi(L,Pe,Ie),Ie.programs=Ve.programs,j.capabilities=Fe,j.extensions=Pe,j.properties=z,j.renderLists=Ue,j.shadowMap=Ke,j.state=R,j.info=Ie}y!==1009&&(ee=new vi(y,t.width,t.height,u,i,a));let V=new Ro(j,L);this.xr=V,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){V.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)_(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(le.copy(be).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(ue.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=b.has(t)}if(e){let e=oe.texture.type,t=x.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,L.clearBufferuiv(L.COLOR,0,S)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,L.clearBufferiv(L.COLOR,0,w))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),qe.dispose(),Ue.dispose(),We.dispose(),B.dispose(),z.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),$e.dispose(),et.dispose(),Ve.dispose(),V.dispose(),V.removeEventListener(`sessionstart`,gt),V.removeEventListener(`sessionend`,_t),vt.stop()};function nt(e){e.preventDefault(),o(`WebGLRenderer: Context Lost.`),te=!0}function at(){o(`WebGLRenderer: Context Restored.`),te=!1;let e=Ie.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;tt(),Ie.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function ot(e){_(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),z.remove(e)}function lt(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;$e.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Re.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),Te===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),O=We.get(n),O.init(t),A.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),M!==null&&M.updateLights(O.state.lightsArray),Ee=this.localClippingEnabled,Te=Ge.init(this.clippingPlanes,Ee),Te===!0&&Ge.setGlobalState(this.clippingPlanes,t),M!==null&&Ke.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),O=A.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new Ir;vt.setAnimationLoop(pt),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){ft=e,V.setAnimationLoop(e),e===null?vt.stop():vt.start()},V.addEventListener(`sessionstart`,gt),V.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){_(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;M!==null&&M.renderStart(e,t);let n=V.enabled===!0&&V.isPresenting===!0,r=ee!==null&&(oe===null||n)&&ee.begin(j,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(t),t=V.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,oe),O=We.get(e,A.length),O.init(t),O.state.textureUnits=B.getTextureUnits(),A.push(O),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,Xe,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ge.init(this.clippingPlanes,Ee),D=Ue.get(e,k.length),D.init(),k.push(D),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,j.sortObjects)}yt(e,t,0,j.sortObjects),D.finish(),M!==null&&M.updateLights(O.state.lightsArray),j.sortObjects===!0&&D.sort(ve,ye),je=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,je&&qe.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ge.beginShadows();let i=O.state.shadowsArray;if(Ke.render(i,e,t),Te===!0&&Ge.endShadows(),(r&&ee.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}je&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(D,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),je&&qe.render(e),bt(D,e,t)}oe!==null&&F===0&&(B.updateMultisampleRenderTarget(oe),B.updateRenderTargetMipmap(oe)),r&&ee.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),$e.resetDefaultState(),se=-1,ce=null,A.pop(),A.length>0?(O=A[A.length-1],B.setTextureUnits(O.state.textureUnits),Te===!0&&Ge.setGlobalState(j.clippingPlanes,O.state.camera)):O=null,k.pop(),D=k.length>0?k[k.length-1]:null,M!==null&&M.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=Be.update(e),a=e.material;a.visible&&D.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,ke.z,s,t)}}else a.visible&&D.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),Te===!0&&Ge.setGlobalState(j.clippingPlanes,n),r&&R.viewport(le.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new xn(1,1,{generateMipmaps:!0,type:e?pe:kt,minFilter:l,samples:Math.max(4,Fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let i=O.state.transmissionRenderTarget[r.id],o=r.viewport||le;i.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(fe),me=j.getClearAlpha(),me<1&&j.setClearColor(16777215,.5),j.clear(),je&&qe.render(n);let d=j.toneMapping;j.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),Te===!0&&Ge.setGlobalState(j.clippingPlanes,r),St(e,n,r),B.updateMultisampleRenderTarget(i),B.updateRenderTargetMipmap(i),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(i),B.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,u),j.setClearColor(fe,me),f!==void 0&&(r.viewport=f),j.toneMapping=d}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function H(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Ae);let r=z.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ve.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),Ot(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=H(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Da.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=Ae),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?j.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ht.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=O.state.lights;if(Te===!0&&(Ee===!0||e!==ce)){let t=e===ce&&r.id===se;Ge.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===H(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,D=S.getUniforms(),k=v.uniforms;if(R.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(L,`projectionMatrix`,e.projectionMatrix),D.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&D.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&D.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&D.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&D.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){D.setOptional(L,i,`bindMatrix`),D.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(D.setOptional(L,i,`batchingTexture`),D.setValue(L,`batchingTexture`,i._matricesTexture,B),D.setOptional(L,i,`batchingIdTexture`),D.setValue(L,`batchingIdTexture`,i._indirectTexture,B),D.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Je.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Go()),w){if(D.setValue(L,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&jt(k,T),a&&r.fog===!0&&He.refreshFogUniforms(k,a),He.refreshMaterialUniforms(k,r,_e,ge,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=E,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Da.upload(L,Dt(v),k,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Da.upload(L,Dt(v),k,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(L,`center`,i.center),D.setValue(L,`modelViewMatrix`,i.modelViewMatrix),D.setValue(L,`normalMatrix`,i.normalMatrix),D.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];et.update(n,S),et.bind(n,S)}}return S}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ie=t,F=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,R.viewport(le),R.scissor(ue),R.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(be).multiplyScalar(_e).floor(),ue.copy(xe).multiplyScalar(_e).floor(),de=Se;if(n!==0&&(r=N),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(le),R.scissor(ue),R.setScissorTest(de),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Pt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){_(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){_(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){_(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Qe.convert(c),Qe.convert(l),a)}finally{let e=oe===null?null:z.get(oe).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Qe.convert(l),Qe.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=oe===null?null:z.get(oe).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ae(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Qe.convert(t.format),_=Qe.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,P),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ie=0,F=0,oe=null,R.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function qo(e){let t=[],n=new Map;for(let r of e.cells.values())lt(r.def)===`pueblo`&&(t.push(r),n.set(r,void 0));let r=[];for(let i of t)for(let a=0;a<6;a++){let o=e.get(Bt(i.cell,a));if(!o||n.has(o)||!Ie(i,o,a))continue;let s=lt(o.def);if(n.set(o,i),(s===`pradera`||s===`monte`)&&t.push(o),s===`refugio`||s===`hosteria`){let e=[o.cell];for(let t=i;t;t=n.get(t))e.push(t.cell);e.length>=3&&e.length>r.length&&(r=e.reverse())}}return r}function Jo(e,t){let n=[e.get(t)],r=new Map([[n[0],void 0]]);for(let t of n)for(let i=0;i<6;i++){let a=e.get(Bt(t.cell,i));if(!a||r.has(a)||!Ie(t,a,i))continue;let o=lt(a.def);if(o===`pueblo`){let e=[a.cell];for(let i=t;i&&i!==n[0];i=r.get(i))e.push(i.cell);return e}(o===`pradera`||o===`monte`)&&(r.set(a,t),n.push(a))}return[]}function Yo(e,t,n){return t.some(t=>lt(e.get(t)?.def)===`monte`)?`Por el paso cordillerano`:t.some(t=>x(e.get(t)))?`Por la ribera`:n}function Xo(e,t){let n=[];function r(t,r,i,a){n.push({grupo:`Viajes`,celdas:t,nombre:r,detalle:Yo(e,t,i),dibujo:a})}for(let r of t.ferris){let t=Jo(e,r[0]),i=Jo(e,r[r.length-1]),a=[...t,...r,...i.reverse()];n.push({grupo:`Viajes`,celdas:a,nombre:`Ferri del lago`,detalle:`Por camino y agua`,dibujo:`ferri`})}for(let e of t.caminos)r(e,`Colectivo`,`Entre dos pueblos`,`micro`);for(let e of t.repartos)r(e,`Camioneta de reparto`,`Del pueblo al mercado`,`reparto`);let i=qo(e);i.length&&r(i,lt(e.get(i[i.length-1])?.def)===`refugio`?`Camino al refugio`:`Camino a la hostería`,`Desde el pueblo`,`paso`);let a={bosque:`Junto al bosque`,lago:`Pueblo costero`,monte:`Al pie del cerro`,pradera:`Pueblo de campo`,ruta:`Junto al camino`};for(let[t,r]of dr(e))n.push({grupo:`Oficios`,dibujo:`casa`,celdas:[e.cells.get(t).cell],nombre:lr[r],detalle:a[r]});let o={flamencos:[`Flamencos`,`Humedal`],huemul:[`Huemul`,`Bosque cordillerano`],ventisquero:[`Ventisquero`,`Alta montaña`]};for(let[t,r]of nr(e)){let[i,a]=o[r];n.push({grupo:`Naturaleza`,dibujo:r,nombre:i,detalle:a,celdas:[e.cells.get(t).cell]})}return n}var Zo={ferri:`<path fill="#d9eddf" d="M5 21h23l-4 5H10Z"/><path fill="#ffcf69" d="M10 14h13l3 7H8Z"/><path d="M15 14V9h4v5M6 29q4-3 7 0t7 0t7 0M12 18h2m3 0h2"/>`,micro:`<rect x="3" y="10" width="26" height="14" rx="3" fill="#e5824a"/><path fill="#ffedc5" d="M3 17v-4h25v4Z"/><path d="M9 13v4m7-4v4m6-4v4"/><circle cx="9" cy="24" r="2.6" fill="#faf1c4"/><circle cx="23" cy="24" r="2.6" fill="#faf1c4"/>`,reparto:`<path fill="#719c75" d="M3 16h13V9h7l4 8h2v7H3Z"/><path d="M19 12h4l2 5h-6Z" fill="#ffedc5"/><path d="M5 16v-5h8v5" fill="#e3a759"/><circle cx="9" cy="24" r="2.6" fill="#faf1c4"/><circle cx="23" cy="24" r="2.6" fill="#faf1c4"/>`,casa:`<path fill="#ffda94" d="M5 14h19v13H5z"/><path fill="#df7752" d="m2 15 10-10 10 10Zm10-10h9l9 10h-8Z"/><path d="M18 15v12m-9 0v-8h5v8m6-8h2"/>`,huemul:`<path d="m12 13-4-4V4M8 9 4 6M20 13l4-4V4m0 5 4-3"/><path d="M12 14 3 11q1 7 7 7l3 9 3 2 3-2 3-9q6 0 7-7l-9 3Z" fill="#d6a060"/><path d="M12 19h1m6 0h1m-5 6h2"/>`,flamencos:`<path fill="#ed947e" d="M7 15q5-2 12 1c6 2 2-6 0-7-4-7 8-8 8 0l-4 1q8 13-7 12-7 0-9-7Z"/><path d="m26 8 3 4-5-2M13 22v6m5-6-1 5M6 29h16M11 17l5 2"/>`,ventisquero:`<path fill="#91c6c5" d="m2 25 9-15 4 5 5-10 11 20Z"/><path fill="#fffbeb" d="m15 15 5-10 6 11-5-4-2 4-2-2Z"/><path d="m15 15-4 10m11-6-2 5"/>`,paso:`<path fill="#94ae82" d="m2 22 9-15 6 9 6-6 7 12Z"/><path d="m6 28 10-9 3 6 4 3" fill="#ffdb9a"/>`};function Qo(e){return`<svg viewBox="0 0 32 32" aria-hidden="true" stroke="#234d43" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none">`+Zo[e]+`</svg>`}function $o(e,t,n){if(e.replaceChildren(),!t.length){let t=document.createElement(`div`);t.className=`sinLugares`,t.innerHTML=Qo(`micro`)+`<p>Uní dos pueblos por camino para ver el colectivo.</p>`,e.append(t);return}let r=new Map;for(let e of t){let t=r.get(e.nombre)??[];t.push(e),r.set(e.nombre,t)}let i=``;for(let t of r.values()){let r=t[0];if(r.grupo!==i){let t=document.createElement(`h3`);t.textContent=i=r.grupo,e.append(t)}let a=document.createElement(`div`);a.className=`destino`;let o=document.createElement(`button`);o.className=`visitar`,o.title=r.detalle,o.setAttribute(`aria-label`,r.nombre+` · `+r.detalle),o.innerHTML=Qo(r.dibujo)+`<span><strong>`+r.nombre+`</strong></span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 5 5 5-5 5" stroke="currentColor" stroke-width="2" fill="none"/></svg>`;let s=0;if(o.onclick=()=>n(t[s]),a.append(o),t.length>1){let e=document.createElement(`button`);e.className=`otroSitio`;let n=()=>{e.textContent=s+1+`/`+t.length,e.setAttribute(`aria-label`,`Cambiar ubicación de `+r.nombre+`, `+e.textContent),o.title=t[s].detalle,o.setAttribute(`aria-label`,r.nombre+`, `+e.textContent+` · `+o.title)};e.onclick=()=>{s=(s+1)%t.length,n()},n(),a.prepend(e)}e.append(a)}}function es(e,t){let n=[],r=new Set;for(let[i,a]of t){let t=e.cells.get(i);if(!a.trim()||r.has(i)||t?.def.kind!==`lago`)continue;let o=u(e,t.cell);if(o.length<6)continue;let s=new Set(o.map(V)),c=Vn({q:0,r:0},sr);for(let e of o)r.add(V(e)),c.add(Vn(e));c.x/=o.length,c.z/=o.length;let l=-1/0,d=c;for(let e of o){let t=Vn(e,sr),n=He(e).filter(e=>s.has(V(e))).length-t.distanceTo(c)/5;n>l&&(l=n,d=t)}d.add(c.sub(d).clampLength(0,.95)),n.push({nombre:a,centro:d,agua:s})}return n.sort((e,t)=>t.agua.size-e.agua.size)}function ts({centro:e,agua:t},n){let r=Math.cos(n),i=-Math.sin(n);for(let n=1;n<=15;n+=.4)if(!t.has(V(zt(e.x+n*r,e.z+n*i)))||!t.has(V(zt(e.x-n*r,e.z-n*i))))return 2*n;return 30}function ns(e,t){return{ancho:ts(e,t),alto:ts(e,t+Math.PI/2)}}var rs=[];function is(e,t,n,r,i=rs,a=[],o=ns(t,e.yaw)){if(e.currentView===`port`||e.currentView===`home`||!n||!r)return;let{x:s,y:c,visible:l}=e.project(t.centro),{left:u,right:d,top:f,bottom:p}=e.area;if(!l||s<u||s>d||c<f||c>p)return;let m=-t.centro.clone().applyMatrix4(e.cam.matrixWorldInverse).z,h=e.focal/m,g=Math.min(1.08,.69+h/65,o.ancho*h/n,o.alto*h*Math.sin(e.tilt)/r),_=Fr(Math.min((g-.59)*6,(e.tilt-.6)*6,(e.distance-8)/4),0,1);if(!_)return;let v=n*g/2+7,y=r*g/2+5;if(!(s-v<u||s+v>d||c-y<f||c+y>p)&&!a.some(e=>Math.abs(e.x-s)<v+e.rx&&Math.abs(e.y-c)<y+e.ry)&&!i.some(e=>Math.abs(e.x-s)<v+e.radio&&Math.abs(e.y-c)<y+e.radio))return{x:s,y:c,rx:v,ry:y,escala:g,opacidad:_}}function as(e,t){let n=e.ownerDocument,r=n.createElement(`div`);r.className=`rotulosLago`,r.hidden=!0,e.prepend(r);let i=new C,a=new C,o,s,c,l=t.area,u=NaN,d=!0,f=[];n.fonts?.ready.then(()=>{d=!0});function p(p,m,h,g=rs){if(!m.size&&s&&(s=o=void 0,f=[],r.replaceChildren()),!h||!m.size||e.hidden){r.hidden||=!0;return}let _=o!==p||s!==m;if(!_&&!d&&!r.hidden&&c===g&&l===t.area&&i.equals(t.cam.matrixWorld)&&a.equals(t.cam.projectionMatrix))return;if(i.copy(t.cam.matrixWorld),a.copy(t.cam.projectionMatrix),l=t.area,c=g,r.hidden&&=!1,_){o=p,s=m;let e=es(p,m),t=e.length!==f.length||e.some((e,t)=>e.nombre!==f[t].lago.nombre);f=e.map((e,r)=>{if(!t)return{...f[r],lago:e};let i=n.createElement(`span`);return i.textContent=e.nombre,{lago:e,el:i,ancho:0,alto:0,agua:{ancho:0,alto:0}}}),t&&(r.replaceChildren(...f.map(e=>e.el)),d=!0)}if(d){for(let e of f)e.ancho=e.el.offsetWidth,e.alto=e.el.offsetHeight;d=!1}let v=[];for(let e of f){(_||u!==t.yaw)&&(e.agua=ns(e.lago,t.yaw));let n=is(t,e.lago,e.ancho,e.alto,g,v,e.agua);e.el.style.opacity=String(n?.opacidad??0),n&&(v.push(n),e.el.style.transform=`translate3d(${n.x}px,${n.y}px,0) translate(-50%,-50%) scale(${n.escala})`)}u=t.yaw}return{actualizar:p}}function os(e,t){if(e.fin||t.inicioPueblo||t.espera||t.completo&&!t.pedido)return null;let n=t.posibles.length>0,r=t.pedido&&e.board.cells.size-t.pedido.desde+1>=6;if(!n&&(e.restantes===1||r))return null;for(let r of e.abiertos){let i=He(r).map(t=>e.board.get(t)),a=i.map(e=>lt(e?.def));for(let o=0;o<6;o++){let s=i[o],c=i[(o+1)%6];if(!s||!c)continue;let l=t.trio.findIndex(e=>e===a[o]);if(l<0)continue;let u=t.trio[(l+1)%3],d=t.trio[(l+2)%3],f=a[(o+1)%6],p=f===u?d:f===d?u:void 0;if(!p)continue;let m={pieza:p,celda:r,vecinas:[s.cell,c.cell]};if(n){if(!t.posibles.includes(p))continue;let n=e.patron(p),i=On(n);for(let a=0;a<i;a++){let s=i===1?void 0:(ve(n)+a)%i,c=e.calcular(r,p,s);if(c&&!e.bloqueada(c)&&(t.pedido?c.pedidos.some(e=>e.ruta===t.r):c.estrenos.includes(t.indice)&&c.vertices&1<<o))return{...m,completa:!0,rumbo:s}}}else if((!t.pedido||e.puedeEsperarPedido(p,t.pedido))&&(p!==`soto`||e.admitePlaza(r))&&(p!==`faro`||a.includes(`lago`))&&!(p===`linde`&&[...gt(e.board,r).values()].includes(-1))){if(!e.actualizada)return{...m,completa:!1};for(let n of Cn(p,e.estricto,e.reparto>=3))for(let r=0;r<On(n);r++){let{caminos:s,cortes:c}=k(p,n,w(n)?r:-1,i,e.estricto,e.board);if(!c&&(t.pedido||xt(p,a,e.logros,{vecinos:i,caminos:s,cortes:c},e.cuencas).vertices&1<<o))return{...m,completa:!1}}}}}return null}function ss(e,t){return e.actualizada&&!t.pedido&&(t.indice===1||t.indice===2)}function cs(e,t){return(e===`pueblo`||e===`termas`?`Faltan `:`Falta `)+H[e]+(t&&e===`pueblo`?` con calle`:``)}function ls(e,t){let n=new Set(e.abiertos.map(V)),r=ss(e,t);for(let i of e.board.cells.values()){let e=lt(i.def),a=t.trio.findIndex(t=>t===e);if(a<0)continue;let o=He(i.cell).map(e=>n.has(V(e)));if(o.some((t,n)=>t&&o[(n+1)%6]&&(!r||e!==`pueblo`||M(i,n)===`camino`||M(i,(n+1)%6)===`camino`)))return a}return-1}function us(e,t){return!t||t.impedida?!1:e.pedido?t.pedidos.some(t=>t.ruta===e.r):t.estrenos.includes(e.indice)}function ds(e,t,n,r){if(t.completo&&!t.pedido)return{presentes:[!0,!0,!0],estado:`hecho`};if(us(t,r))return{presentes:[!0,!0,!0],estado:`previa`};if(n){let e=n.pieza,r=t.trio,i=r.lastIndexOf(e);return{presentes:r.map((e,t)=>t!==i),falta:e,estado:n.completa?`ahora`:`espera`}}let i=ls(e,t);return{presentes:t.trio.map((e,t)=>t===i),estado:`armar`}}var fs=new WeakMap;function ps(e){return!e.reto||e.fin?!1:(fs.has(e.board)||fs.set(e.board,{cierre:vt(e,[e.reto],!0)}),!!fs.get(e.board)?.cierre)}function ms(e){if(!e.reto||e.fin)return;ps(e);let t=fs.get(e.board);return t.cierre?t.cierre:(e.reto.meta>1&&!(`avance`in t)&&(t.avance=vt(e,[e.reto])),t.avance)}function hs(e,t){let n=e.board.cells.size;return Math.min(e.restantes,qe(t,n))}var gs=e=>e===1?`Último turno`:e+` turnos`,_s=(e,t)=>t.pedido?Math.min(e.restantes,6-e.board.cells.size+t.pedido.desde):0;function vs(e,t,{falta:n,estado:r,presentes:i}){if(r===`previa`)return`Listo para colocar`;if(n)return r===`espera`&&e.mano.includes(n)?`Otra variante de `+H[n]:cs(n,ss(e,t));let a=t.trio.filter((e,t)=>!i[t]).map(e=>H[e]);return a.length===2?a[0]===a[1]?`Faltan 2 fichas de `+a[0]:`Faltan `+a.join(` y `):a.join(` · `)}function ys(e,t){if(e.cuencas&&t.trio.some(t=>e.nuevas.includes(t)))return;let n=e.reto;if(n&&nt(n.tipo))return t.r===0&&!t.posibles.length?n:void 0;if(!(e.reparto!==4||!n||t.r!==1||t.completo||t.pedido||t.posibles.length||!t.trio.some(e=>e===`soto`)||e.mano.includes(`soto`))&&[`bosque`,`monte`,`lago`,`desembocadura`,`agua`,`fusion`].includes(n.tipo))return n}function bs(e){let t=e.partida,n=[];if(t.fin)return n;for(let r of e.metas){if(r.completo&&!r.pedido)continue;if(r.inicioPueblo){let{valor:e,meta:t,texto:i}=r.inicioPueblo;n.push({id:r.r,nombre:r.titulo,detalle:i,fichas:[`pueblo`],ruta:r.nombre+` · Casas `+e+`/`+t,listo:!1,puede:!1});continue}if(r.espera){let{pieza:e,texto:t,cuenta:i}=r.espera;n.push({id:r.r,nombre:r.titulo,detalle:t,fichas:[e],ruta:r.nombre+` · `+i,listo:!1,puede:!1});continue}let i=os(t,r),a=ds(t,r,i,e.previa),{estado:o}=a,s=t.crecimiento&&$e(t.crecimiento,r.r,t.cuencas),c=s?H[s.pieza]+` `+(s.valor>=s.meta?`en espera`:s.valor+`/`+s.meta):r.progreso+`/3`;n.push({id:r.r,nombre:r.titulo,detalle:vs(t,r,a),fichas:r.trio,calles:ss(t,r),ruta:r.pedido?`Pedido · `+gs(_s(t,r)):t.clasico?`Trío`:r.nombre+` · `+c,listo:o===`previa`,puede:o===`ahora`,pista:!e.editando&&o===`ahora`&&i?i:void 0})}let r=t.reto;if(r){let i=!!e.previa?.reto,a=!i&&ps(t),o=!i&&!e.editando?ms(t):void 0;n.push({id:3,nombre:r.titulo,ruta:`Reto · `+gs(hs(t,r)),fichas:r.fichas,detalle:i?`Listo para colocar`:(r.meta>1?r.cantidad+`/`+r.meta+` · `:``)+r.texto,listo:i,puede:a,pista:o?{pieza:o.pieza,celda:o.celda,giroDeReto:o.giro,completa:!0,vecinas:[]}:void 0})}let i=e.metas.some(e=>ys(t,e)),a=e=>(e.listo?0:e.puede?2:4)+Number(!i||e.id!==3);return n.sort((e,t)=>a(e)-a(t))}function xs(e,t,n=!1,r=!1){return`<span class="maqueta" aria-hidden="true">`+t.map(t=>e(t,n&&t===`pueblo`,r)).join(``)+`</span>`}var Ss=`<span class="tilde">`+nn(`check`)+`</span>`;function Cs(e,t){if(!(!e.recorridosActivos||e.board.cells.size<Mt[t].desde||e.distancias[t].completo))for(let n of e.mano){if(t===`rio`?![`bosque`,`turbal`,`lago`].includes(n):![`pueblo`,`pradera`,`monte`].includes(n))continue;let r=On(e.patron(n));for(let i of e.abiertos)for(let a=0;a<r;a++){let o=r===1?void 0:a,s=e.calcular(i,n,o)?.distancias.find(e=>e.tipo===t);if(s)return{celda:i,pieza:n,rumbo:o,completa:!0,vecinas:s.celdas.filter(e=>e.q!==i.q||e.r!==i.r)}}}}function ws(e,t){let n=e.partida;if(!n.recorridosActivos||e.editando)return``;let r=Kt.flatMap((r,i)=>{let a=Mt[r];if(n.board.cells.size<a.desde||n.distancias[r].completo)return[];let o=n.distancias[r],s=g.length+bn.length+i,c=e.previa?.distancias.some(e=>e.tipo===r),l=!c&&Cs(n,r);l&&t.set(s,l);let u=c?`Listo para colocar`:l?`A una ficha`:o.cantidad===5?`Falta el otro caserío`:(r===`rio`?`Desde el lago`:`Desde el caserío`)+` · `+o.cantidad+`/5`,d=c?Ss:l?`<button class="atajo" data-tramo="`+s+`" aria-label="Probar el cierre de `+a.titulo+`">Probar</button>`:o.celdas.length?`<button class="atajo avance" data-zona="`+s+`" aria-label="Ubicar el tramo de `+a.titulo+`">`+nn(`fit`)+` Ver</button>`:``;return[`<section class="recorridoLargo ${r}">
      <div>${xs(e.imagen,a.fichas,r===`camino`,r===`rio`)}
        <span class="textoMeta"><small>+${a.puntos} pts</small><b>${a.titulo}</b></span>${d}</div>
      <div class="avanceTramos"><progress aria-label="${a.titulo}" max="5" value="${c?5:o.cantidad}"></progress>
        <small>${u}</small></div>
      <details data-ejemplo="${i}"><summary>Ver ejemplo<span class="lectura"> de ${a.titulo}</span></summary>
        <span>${a.texto}</span><canvas aria-hidden="true"></canvas><small>${a.lugar}</small></details></section>`]});return r.length?`<div class="tituloZonas">Recorridos sin plazo</div>`+r.join(``):``}function Ts(e,t){let n=t.partida.reto;if(e.id===3&&n)return(n.meta>1?n.cantidad+`/`+n.meta+` · `:``)+gs(hs(t.partida,n));let r=t.metas[e.id];return r.inicioPueblo?r.inicioPueblo.valor+`/`+r.inicioPueblo.meta+` fichas`:r.pedido||r.espera?e.ruta:e.listo||e.puede||t.partida.clasico?e.detalle:r.nombre+` · `+r.progreso+`/`+r.pasos.length}function Es(e,t,n,r){let i=t.partida,a=i.objetivosGanados,o=e=>`<div class="sinMetas">`+xs(t.imagen,[`bosque`,`monte`,`lago`])+`<b>`+e+`</b></div>`;if(e.innerHTML=i.fin?``:`<div class="estadoObjetivos" role="group" aria-label="Estado de los objetivos"><button aria-pressed="`+!n+`">Por hacer</button><button aria-pressed="`+n+`">Cumplidos (`+a.length+`)</button></div>`,e.querySelectorAll(`.estadoObjetivos button`).forEach((e,t)=>{e.onclick=()=>{!!t!==n&&r.cambiar(!!t)}}),n){if(!a.length)return e.insertAdjacentHTML(`beforeend`,o(`Todavía sin logros`));let n=document.createElement(`button`);n.className=`anteriores`,n.textContent=`Ver anteriores`,e.append(n);let r=0;function i(){let e=a.slice(r,r+12);n.insertAdjacentHTML(`beforebegin`,e.map(e=>`<div class="cumplido">`+xs(t.imagen,e.fichas)+`<span class="textoMeta"><small>`+e.grupo+` · Turno `+e.turno+`</small><b>`+e.titulo+`</b></span>`+Ss+`</div>`).join(``)),r+=e.length,r===a.length&&n.remove()}n.onclick=i,i();return}let s=bs(t),c=[`Extendé el bosque`,`Sumá cerros`,`Conectá casas`,`Extendé el lago`,`Casas en dos orillas`],l=(i.trazado?g:p).flatMap((e,n)=>{let r=i.regiones[n];return!r.inicio||r.cantidad>=e.meta||i.clasico||t.editando?[]:[`<button class="verZona" data-zona="`+n+`" aria-label="Ubicar `+e.titulo+` `+r.cantidad+` de `+e.meta+`. `+e.texto+`">`+xs(t.imagen,[e.tipo])+`<b>`+c[n]+`</b><span>`+r.cantidad+`/`+e.meta+`</span>`+nn(`fit`)+`</button>`]}),u=i.infinito&&!t.editando?bn.flatMap((e,n)=>{let r=wn(i.board,e).length;if(r<3)return[];let a=Ye(e,r);return[`<button class="verZona" data-zona="`+(g.length+n)+`" aria-label="Ubicar `+a.titulo+`, `+r+` de `+a.meta+`">`+xs(t.imagen,[Ue(e)])+`<b>`+a.titulo+`</b><span>`+r+`/`+a.meta+`</span>`+nn(`fit`)+`</button>`]}):[],d=s.map(e=>{let n=e.listo?`lista`:e.puede?`posible`:``,r=e.pista?`<button class="atajo`+(e.puede?``:` avance`)+`" data-probar="`+e.id+`" aria-label="Probar `+H[e.pista.pieza]+` para `+e.nombre+`">Probar</button>`:``,a=Ts(e,t),o=a===e.detalle||t.metas[e.id]?.inicioPueblo?``:`<span class="lectura">. `+e.detalle+`</span>`;return`<div class="porHacer `+n+`"><button class="verMeta" data-objetivo="`+e.id+`">`+xs(t.imagen,e.fichas,e.calles,e.id===3&&!!i.reto&&nt(i.reto.tipo))+`<span class="textoMeta"><b>`+e.nombre+`</b><small>`+a+`</small>`+o+`</span>`+(e.listo?Ss:``)+`</button>`+r+`</div>`}).join(``),f=new Map,m=ws(t,f);e.insertAdjacentHTML(`beforeend`,(d||(!m&&!u.length&&!l.length?o(`¡Todo cumplido!`):``))+m+(u.length?`<div class="tituloZonas">Paisajes</div>`+u.join(``):``)+(l.length?`<div class="tituloZonas">Regiones · +50 pts</div>`+l.join(``):``));for(let t of e.querySelectorAll(`[data-objetivo]`))t.onclick=()=>r.elegir(Number(t.dataset.objetivo));for(let t of e.querySelectorAll(`[data-probar]`)){let e=s.find(e=>e.id===Number(t.dataset.probar));t.onclick=()=>r.probar(e.id,e.pista)}for(let n of e.querySelectorAll(`[data-ejemplo]`))n.ontoggle=()=>{n.open&&(Tr(n.querySelector(`canvas`),Kt[Number(n.dataset.ejemplo)],t.zona),n.ontoggle=null)};for(let t of e.querySelectorAll(`[data-tramo]`)){let e=Number(t.dataset.tramo);t.onclick=()=>r.probar(e,f.get(e))}for(let t of e.querySelectorAll(`[data-zona]`))t.onclick=()=>r.ubicar(Number(t.dataset.zona))}function Ds(e,t,n){let r=0;function i(){window.clearTimeout(r),e.replaceChildren()}function a(t){i(),e.classList.remove(`abajo`);let a=document.createElement(`button`);a.className=`siguiente reto`,a.innerHTML=`<span><small>Nuevo reto</small><strong>`+t.titulo+`</strong></span>`,a.setAttribute(`aria-label`,`Nuevo reto · `+t.texto),a.onclick=()=>n(3),e.append(a),a.onfocus=a.onpointerdown=()=>window.clearTimeout(r),a.onblur=a.onpointercancel=()=>{r=window.setTimeout(i,1800)},r=window.setTimeout(i,3600)}function o(o,s,c,l=!0){i();let{nombres:u,siguiente:d,etiqueta:f}=o,p=u.length<=2?u.join(` y `):u[0]+` y `+(u.length-1)+` más`;e.classList.toggle(`abajo`,c),e.innerHTML=`<div class="ganado">
      <span class="medalla">${nn(`check`)}</span>
      <span><small class="soloLectura">${f}</small><strong>${p}</strong></span>
      <span class="premio">${s}</span></div>`;function m(){if(o.reto)return a(o.reto);if(!d)return i();let s=o.nuevo?d.pedido?`Nuevo pedido`:`Nuevo objetivo`:`Siguiente objetivo`,c=document.createElement(`button`);c.className=`siguiente`,c.setAttribute(`aria-label`,[s,d.titulo,...d.trio.map(e=>H[e])].join(` · `)),c.innerHTML=`<span><small>${s}</small><strong>${d.titulo}</strong></span>
        <span class="miniaturas" aria-hidden="true">${d.trio.map(e=>t(e)).join(``)}</span>`,c.onclick=()=>n(d.r),e.replaceChildren(c),c.onfocus=c.onpointerdown=()=>window.clearTimeout(r),c.onblur=c.onpointercancel=c.onpointerup=()=>{window.clearTimeout(r),c.matches(`:focus-visible`)||(r=window.setTimeout(i,2e3))},r=window.setTimeout(i,4500)}r=window.setTimeout(l?m:i,d?2350:3200)}return{mostrar:o,cerrar:i,presentar:a}}function Os(e,t,n,r,i){let{estrenos:o,pedidos:s,cumplidos:c,hitos:l,distancias:u}=t;if(!u.length&&!l.length&&!o.length&&!s.length&&!c.length&&!(t.reto&&i))return null;let d=[...u.map(e=>Mt[e.tipo].titulo),...l.map(e=>e.titulo),...o.map(e=>a[e].titulo),...s.map(e=>e.titulo),...c.map(e=>g[e].titulo),...t.reto&&i?[i.titulo]:[]],f=u.length?u.flatMap(e=>e.celdas):[n];if(u.length)u.some(e=>e.tipo===`camino`)&&lt(e.board.get(n)?.def)===`pueblo`&&!f.some(e=>e.q===n.q&&e.r===n.r)&&He(n).some(e=>f.some(t=>t.q===e.q&&t.r===e.r))&&f.push(n);else if(t.reto&&t.recorrido)for(let e of t.recorrido)(e.q!==n.q||e.r!==n.r)&&f.push(e);else if(o.length||s.length){let r=He(n),i=t=>t.map(t=>lt(e.board.get(t)?.def)).sort().join(`/`),a=s.length?[...s[0].trio].sort().join(`/`):``,c=0;for(let e=0;e<6;e++){let s=[r[e],r[(e+1)%6]],l=t.vertices&1<<e?t.esquinas[c++]:-1;if(o.length?l===o[0]:i([n,...s])===a){f.push(...s);break}}}else{let r=l.length?wn(e.board,l[0].zona):c.length?_n(e.board,e.regiones[c[0]].inicio):be(e.board,n,t);for(let e of r)(e.q!==n.q||e.r!==n.r)&&f.push(e)}let p=[...o.map(e=>e%3),...s.map(e=>e.ruta)],m=e.fin?void 0:p.map(e=>r[e]).find(e=>e&&!e.espera&&!e.inicioPueblo&&(e.pedido||!e.completo)),h=!e.fin&&e.clasico?r.find(e=>!e.completo):void 0,_=!e.fin&&t.reto?e.reto:void 0;return{nombres:d,celdas:f,etiqueta:u.length?`¡Recorrido completo!`:o.length?`¡Objetivo cumplido!`:s.length?`¡Pedido entregado!`:l.length?hn[l[0].zona]+` · `+f.length+` fichas`:c.length?`¡Región completa!`:`¡Reto cumplido!`,siguiente:m??h,reto:m?void 0:_,nuevo:!!(m||_)}}function ks(e,t){let n=e.querySelector(`strong`),r=e.querySelector(`small`),i=e.querySelector(`[role=group]`),a=new Map,o=``,s=0;function c(t){let n=i.querySelector(`button:empty`);if(!n||e.hidden)return;let r=Number(n.value),o=document.createElement(`canvas`),l=Or(o,`soto`,t,void 0,void 0,0,r);l.dibujar(0,.06),l.liberar(),a.set(t+r,o),n.append(o),s=requestAnimationFrame(()=>c(t))}return{ocultar(){e.hidden=!0,cancelAnimationFrame(s)},mostrar({modelos:l,casas:u},d,f){let p=f+l.join(`-`);e.hidden=!1,n.textContent=Be[d],r.textContent=u===1?`1 Casa`:u+` Casas`,r.title=`Fichas de Casas conectadas en este pueblo`,p!==o&&(o=p,i.replaceChildren(...l.map(e=>{let n=document.createElement(`button`);n.type=`button`,n.title=Be[e],n.setAttribute(`aria-label`,n.title),n.value=String(e),n.onclick=()=>t(e);let r=a.get(f+e);return r&&n.append(r),n}))),cancelAnimationFrame(s),s=requestAnimationFrame(()=>c(f));for(let e of i.querySelectorAll(`button`)){let t=Number(e.value)===d;e.setAttribute(`aria-pressed`,String(t))}}}}function As(e,t){if(e.cortes)return t||(e.cortes===1?`1 corte`:e.cortes+` cortes`);if(e.extra){let n=`+`+e.extra+(e.extra===1?` turno`:` turnos`);return t?t+` · `+n:n}return t}function js(e,t,n){return n?e?`conservar`:`confirmar`:e&&!t?`sin marca`:`probar`}function Ms(e,t){return t.timeStamp-e.timeStamp<320&&Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)<26}var Ns=[`Volcán`,`Agujas`,`Dos cumbres`,`Glaciar`,`Filo`,`Pirámide`];function Ps(e,t,n,r){let i=lt(e.def),a=$t(e.def);if(i===`bosque`)return $n(e,t).replace(/^Bosque (?:de )?/,``).replace(/^./,e=>e.toUpperCase());if(Ee(e)===`deshielo`&&r===void 0)return`Deshielo`;if(i===`monte`)return r===void 0?hr(e,t):Ns[r];if(i===`pueblo`)return ce(n.filter(t=>V(t.cell)===V(e.cell)));if(i===`lago`)return(He(e.cell).some(e=>t.get(e)?.def.kind===`linde`)?Yn:Dr)[a];if(i===`turbal`)return[`Pozas`,`Hilos`,`Laguna`][a];if(Ee(e)===`ribera`)return ge[a];if(Ee(e)===`empalme`)return`Empalme rural`;if(i===`pradera`)return[`Pasto bajo`,`Coirones`,`Mallín en flor`,`Vega de lupinos`][a];if(i===`soto`)return Be[a];if(i===`linde`)return Pr[a];if(Dt(i))return a?vr[i][a]:H[i];if(Qe(i)){let t=n.find(t=>V(t.cell)===V(e.cell)&&!t.ala);if(t)return O(t)}return H[i]}function Fs(e,t){let n=lt(e.def);if(Qe(n)){let{salidas:n,centro:r}=Hn(e,t),i=n.filter(Boolean).length;return i?i>2?`Cruce`:r===`adoquines`?`Adoquines`:i===2?`Calle`:`Acceso`:``}let r=He(e.cell).filter(e=>t.get(e)?.def.kind===n).length;return r?n===`monte`?`Cordillera`:n===`lago`?r>1?`Cuenca`:`Canal`:n===`bosque`?`Arboleda`:``:``}var Is=e=>Qe(e)||Dt(e)||e===`soto`||e===`linde`;function Ls(e,t){return t===`lago`||t===`turbal`||t===`pradera`||e===`pradera`||e===`monte`||t===`bosque`||t===`monte`||Qe(t)?!0:Is(t)&&(Is(e)||e===`lago`)}function Rs(e){let{clasico:t,logros:n,mano:r,abiertos:i,paisajes:a}=e,o=i.map(t=>({c:t,lados:He(t).map(t=>lt(e.board.get(t)?.def))}));return F.map((i,s)=>{let c=t?s:oe(n,s),l=t?[s]:le(s),u=l.filter(e=>n[e]).length,d=u===l.length,f=e.pedidos.find(e=>e.ruta===s),p=t=>r.filter(n=>{if(d&&!f)return!1;let r=f?.trio??a[t].trio;if(!r.some(e=>e===n))return!1;let i=On(e.patron(n));return o.some(({c:a,lados:o})=>{if(!mn(r,n,o))return!1;for(let r=0;r<i;r++){let o=e.calcular(a,n,i===1?void 0:r);if(o&&!e.bloqueada(o)&&(f?o.pedidos.includes(f):o.estrenos.includes(t)))return!0}return!1})}),m=p(c);if(e.crecimiento&&!f&&!d&&!m.length)for(let e of l){if(e===c||n[e])continue;let t=p(e);if(t.length){c=e,m=t;break}}if(e.cuencas&&!f&&!d&&!m.length&&e.nuevas.length){let t=l.find(t=>!n[t]&&a[t].trio.some(t=>e.nuevas.includes(t)));t!==void 0&&(c=t)}let h=f&&(e.restantes<=1||e.board.cells.size-f.desde+1>=6),g=e.estricto&&h&&!m.length?void 0:f,_=g??a[c],v=g||e.crecimiento?null:a[c].abre,y=e.cuencas&&e.crecimiento&&!g&&!d?$e(e.crecimiento,s):void 0,b=y&&_.trio.some(e=>e===y.pieza)?Bs(e,s,y):void 0,x=c===1&&!g&&!d?e.faltanCasas:0,S=x?{valor:5-x,meta:5,texto:x===1?`Falta una ficha de Casas.`:`Faltan `+x+` fichas de Casas.`}:void 0,C=S?`Primeras casas`:b?H[b.pieza]:_.titulo;return{nombre:i,r:s,indice:c,espera:b,inicioPueblo:S,titulo:C,trio:_.trio,abre:v,pasos:l,progreso:u,completo:d,posibles:m,pedido:g}})}var zs=new Intl.ListFormat(`es-AR`,{type:`disjunction`});function Bs(e,t,n){let{pieza:r,valor:i,meta:o}=n,s=e.crecimiento,c=r===`mercado`?e.faltanParaMercado:0,l=8-(e.board.cells.size-s.ultimo),u=rn[t].filter(e=>s.abiertas.includes(e)||!a.some(t=>t.abre===e)),d=c?`Sumá `+(c===1?`una ficha más`:c+` fichas más`)+` de Casas.`:i<o?`Sumá `+zs.format(u.map(e=>H[e]))+`.`:l>1?`Puede aparecer en `+l+` turnos.`:r===`faro`?`Dejá libre una orilla.`:`Puede aparecer en la próxima mano.`;return{...n,texto:d,cuenta:i>=o?`En espera`:i+`/`+o}}function Vs(e,t){if(!e.crecimiento)return``;let n=dn(t);if(n===1&&e.faltanCasas){let n=5-e.faltanCasas+1;return t===`pueblo`?`Casas · `+n+`/5`:``}let r=$e(e.crecimiento,n,e.cuencas);return r&&r.valor<r.meta?H[r.pieza]+` · `+(r.valor+1)+`/`+r.meta:``}function Hs(e,t){let n=e.crecimiento;if(!n)return``;if(t===1&&e.faltanCasas){let t=5-e.faltanCasas;return`<div class="crecimientoRuta">
      <div><b>Fichas de Casas</b><strong>${t}/5</strong></div>
      <progress aria-label="Fichas de Casas" max="5" value="${t}"></progress>
      <small>Cuentan las que tienen calle y las que no. Podés repartirlas por el mapa.</small></div>`}let r=t===1?e.faltanParaOtraPlaza:0,i=r?`<small>Para otra Plaza, sumá `+(r===1?`una ficha`:r+` fichas`)+` de Casas.</small>`:``,o=$e(n,t,e.cuencas);if(!o)return`<div class="crecimientoRuta completa">✓ `+rn[t].filter(e=>n.abiertas.includes(e)).map(e=>H[e]).join(` y `)+` disponibles`+i+`</div>`;let{pieza:s,meta:c,valor:l}=o,u=e=>n.abiertas.includes(e)||!a.some(t=>t.abre===e),d=rn[t].filter(u),f=le(t).filter(t=>a[t].abre&&!e.logros[t]&&a[t].trio.every(u)),p=f.length?` +3 por `+zs.format(f.map(e=>a[e].titulo))+`.`:``,m=(e.cuencas?8:3)-(e.board.cells.size-n.ultimo),h=s===`mercado`?e.faltanParaMercado:0,g=h?`Sumá `+(h===1?`una ficha más`:h+` fichas más`)+` de Casas para abrir el Mercado.`:``,_=l<c?`+1 por ficha de `+zs.format(d.map(e=>H[e]))+`.`+p+(h?` `+g:``):h?g:m>1?`Puede aparecer en `+m+` turnos.`:s===`faro`?`Puede aparecer cuando haya costa libre.`:`Puede aparecer en la próxima mano.`;return`<div class="crecimientoRuta">
    <div><b>Próxima ficha · ${H[s]}</b><strong>${Math.min(l,c)}/${c}</strong></div>
    <progress aria-label="Avance hacia ${H[s]}" max="${c}" value="${Math.min(l,c)}"></progress>
    <small>${_}</small>${i}</div>`}function Us(e,t){let n=document.getElementById(`objetivos`),r=document.getElementById(`recetas`),i,a=[],o=!1,s;function c(c,l,u,d=!1){if(n.hidden=d||!u,!u||i===c.board&&l===s&&d===o)return;let f=c.trazado?g:p;i=c.board,s=l,a=Rs(c),o=d,d?r.replaceChildren():r.replaceChildren(...a.map(n=>{let{nombre:r,titulo:i,trio:a,posibles:o,progreso:s,pasos:l,r:u,pedido:d}=n,p=n.completo&&!d,m=document.createElement(`button`);m.setAttribute(`aria-haspopup`,`dialog`),m.setAttribute(`aria-controls`,`metas`),m.onclick=()=>t(u);function h(e,t,n,r=[]){return m.dataset.nombre=e,m.setAttribute(`aria-label`,t),m.innerHTML=`<span aria-hidden="true">`+n+`</span>`+(r.length?`<em aria-hidden="true">`+r.map(e=>`<i class="`+(e?`ganado`:``)+`"></i>`).join(``)+`</em>`:``),m}let g=ys(c,n);if(g){let n=hs(c,g),r=nt(g.tipo),i=nt(g.tipo)?ct[g.tipo].turnos:5,a=ps(c),o=g.meta>1?`<strong>`+g.cantidad+`/`+g.meta+`</strong>`:``;return m.classList.add(`pedido`,`retoPaisaje`),m.classList.toggle(`posible`,a),m.classList.toggle(`ultimo`,n<=2),m.onclick=()=>t(3),h(g.titulo,`Reto · `+g.texto+` · `+n+(n===1?` turno`:` turnos`)+(a?` · Disponible este turno`:``),g.fichas.map(t=>e(t,!1,r)).join(``)+o,Array.from({length:i},(e,t)=>t<n))}let _=n.inicioPueblo?{...n.inicioPueblo,pieza:`pueblo`}:n.espera;if(_){let{valor:t,meta:n,pieza:a}=_,o=Math.min(t,n)+`/`+n;return h(t>=n?i+` · En espera`:i,r+` · Avance hacia `+H[a]+` · `+(t>=n?`En espera`:o),e(a)+`<strong>`+o+`</strong>`),m.insertAdjacentHTML(`beforeend`,`<progress aria-hidden="true" max="`+n+`" value="`+Math.min(t,n)+`"></progress>`),m}if(m.classList.toggle(`hecho`,p),m.classList.toggle(`posible`,o.length>0),p&&!c.clasico){let t=Ce(u).find(e=>c.regiones[e].inicio&&c.regiones[e].cantidad<f[e].meta);if(t!==void 0){let n=f[t],i=c.regiones[t].cantidad;return h(n.titulo,r+` · `+n.titulo+` · `+i+` de `+n.meta,e(n.tipo)+`<strong>`+i+`/`+n.meta+`</strong>`,Array.from({length:n.meta},(e,t)=>t<i))}}let v=d?Math.min(c.restantes,6-c.board.cells.size+d.desde):0;d&&(m.classList.add(`pedido`),m.classList.toggle(`ultimo`,v<=2));let y=p?`Completado`:o.length?`Disponible este turno`:`Ver objetivo`,b=a.map(e=>H[e]).join(` + `),x=d?`Sello de `+r+` ganado · `+v+(v===1?` turno`:` turnos`):r+` · `+s+` de `+l.length,S=d?Array.from({length:6},(e,t)=>t<v):c.clasico?[]:l.map(e=>!!c.logros[e]);return h(i,[(d?`Pedido · `:``)+i,b,x,y].join(` · `),a.map(t=>e(t,t===`pueblo`&&ss(c,n))).join(``),S)}))}return{actualizar:c,get metas(){return a}}}var Ws=[{lugar:`Lácar`,tipo:`trios`,meta:2,texto:`Tríos distintos`,icono:`lago`},{lugar:`Lolog`,tipo:`servicios`,meta:4,texto:`Casas conectadas`,icono:`pueblo`},{lugar:`Quila Quina`,tipo:`regiones`,meta:2,texto:`Regiones completas`,icono:`bosque`},{lugar:`Meliquina`,tipo:`puentes`,meta:1,texto:`Enlaces dobles`,icono:`linde`},{lugar:`Traful`,tipo:`sellos`,meta:2,texto:`Sellos`,icono:`monte`},{lugar:`La Angostura`,tipo:`pedidos`,meta:7,texto:`Pedidos entregados`,icono:`mercado`},{lugar:`Bariloche`,tipo:`estrellas`,meta:5,texto:`Estrellas`,icono:`hosteria`}];function Gs(e){let t=Ws[(e-1)%Ws.length],n=Math.floor((e-1)/Ws.length);return{...t,meta:t.meta+Math.ceil(t.meta*Math.min(n,4)/3)}}var Ks=e=>e>0?`+`+e:e<0?`−`+Math.abs(e):`0`;function qs({tipo:e,valor:t,meta:n}){let r=n-t,[i,a,o]={trios:[`Armá`,`trío distinto`,`tríos distintos`],servicios:[`Conectá`,`casa`,`casas`],regiones:[`Completá`,`región`,`regiones`],puentes:[`Hacé`,`enlace doble`,`enlaces dobles`],sellos:[`Obtené`,`sello`,`sellos`],pedidos:[`Entregá`,`pedido`,`pedidos`],estrellas:[`Ganá`,`estrella`,`estrellas`]}[e];return i+` `+r+` `+(r===1?a:o)}function Js(e,t,n){let{nivel:r,lugar:i,valor:a,texto:o,meta:s,completa:c,icono:l,repeticion:u}=e,d=u?`Práctica`:`Nivel `+r,f=c?`✓ Meta cumplida`:qs(e),p=u?`No suma a la campaña.`:c&&!n?`Terminá el mapa para avanzar.`:``;return`<div class="avanceMapa${c?` ganado`:``}">
    <span aria-hidden="true">${t(l)}</span>
    <div><b>${d} · ${i}</b>
      <span>${f}<strong>${a}/${s}</strong></span>
      <progress value="${a}" max="${s}" aria-label="${o}" aria-valuetext="${a} de ${s}">${a}/${s}</progress>
      ${p?`<small>`+p+`</small>`:``}
    </div></div>`}function Ys(e){let{historial:t,repeticion:n}=e,r=t.at(-1)?.despues.nivel??1,i=n?r:e.nivel,a=Ws.map((e,t)=>{let n=t+1+Ws.length*Math.floor((i-1)/Ws.length),a=n<r,o=a?`cumplida`:n===r?`actual`:`pendiente`;return`<li class="${o}" aria-label="Etapa ${n}, ${e.lugar}, ${o}" title="${e.lugar}"${n===r?` aria-current="step"`:``}>${a?`✓`:n}</li>`}).join(``),o=n?`En `+Gs(r).lugar:`Sigue `+Gs(i+1).lugar,s=!n&&(e.tipo===`puentes`||e.tipo===`regiones`)?e.datos.trios>=5&&!e.datos[e.tipo]?`Sumaste un paso con 5 tríos.`:!e.completa&&e.datos.trios<5&&!e.datos[e.tipo]?`5 tríos distintos también suman un paso.`:``:``,c=`<section class="rutaCampana">
    <div><b>Etapas de campaña</b><span>${o}</span></div>
    <ol aria-label="Etapas de campaña">${a}</ol>
    ${s?`<small>`+s+`</small>`:``}</section>`;if(!t.length)return c;let l=t.slice(-7),u=Math.max(1,...l.map(e=>e.datos.puntos)),d=l.map(({datos:e},n)=>`<li aria-label="Mapa ${t.length-l.length+n+1}, ${e.puntos} puntos, ${e.trios} tríos">
      <b>${e.puntos}</b><i style="height:${Math.max(4,Math.round(53*e.puntos/u))}px"></i><span>${e.trios}/9</span></li>`).join(``),f=l.at(-1).datos,p=l.at(-2)?.datos;return`${c}<section class="historia"><div><b>Puntos y tríos</b><span>Último mapa</span></div><ol>${d}</ol>${p?`<div class="comparacion"><span>Último vs. anterior</span><b>${Ks(f.puntos-p.puntos)} pts · ${Ks(f.trios-p.trios)} ${Math.abs(f.trios-p.trios)===1?`trío`:`tríos`}</b></div>`:``}</section>`}var Xs=[{q:0,r:1},an,{q:1,r:0}],Zs=[`monte`,`soto`,`linde`,`faro`,`bosque`,`hosteria`,`refugio`,`pueblo`,`mercado`,`termas`,`chacra`,`turbal`,`pradera`,`lago`];function Qs(e,t,n,r){if(t.inicioPueblo){let t=new ie(ze(193));return[[-1,1,5],[0,1,4],[-2,1],[-2,2],[-1,2]].forEach(([e,n,r],i)=>{let a=un(`pueblo`,94+i,17*i);a.caserio=!0,a.patron=r===void 0?`libre`:`acceso`,a.rumbo=r,t.put(a,0,{q:e,r:n})}),kr(e,t,n,`caserio`)}let i=[...t.trio].sort((e,t)=>Zs.indexOf(e)-Zs.indexOf(t)),a=r&&!t.pedido&&(t.indice===1||t.indice===2),o=[n,a,...i].join(`/`),s=new ie(ze(193));i.forEach((e,t)=>{let n=e===`monte`&&t===0?23:0,r=un(e,94+t,n);e===`pueblo`&&(r.caserio=!0),Ne(e)&&(r.patron=`libre`),a&&e===`pueblo`&&(r.patron=`recta`,r.rumbo=t),s.put(r,0,Xs[t])}),kr(e,s,n,o)}var $s=e=>new Pt(e,!1,!1,!0,!0,!1,1);function ec(){let e=$s(9);if(!e.place({q:0,r:0},`pueblo`,0,0)||!e.place({q:1,r:0},`soto`))throw Error(`Inicio inválido en Dos calles`);return e}function tc(e){return e.actualizada?[`Calles`,`Lagos`,`Tríos`]:[`Lagos`,`Tríos`]}function nc(e,t){let n=t===`Calles`,r=t===`Lagos`,i=n?ec():new Pt(r?15:95,e.clasico,!e.trazado,e.actualizada);n||(i.place({q:0,r:0},`lago`),i.place({q:1,r:0},`bosque`));let a=n?`pueblo`:r?`lago`:`monte`;function o(t){let r={q:n||t?0:1,r:1},o=n?t?5:4:void 0,s=i.calcular(r,a,o);return{celda:r,premio:e.infinito?{...s,extra:0}:s,board:i.preview(r,a,0,o)}}return{antes:o(!1),despues:o(!0)}}var rc={Calles:[`La calle queda cortada.`,`Las dos calles llegan a la plaza.`,`Girar ficha`],Lagos:[`Los lagos están separados.`,`Los lagos comparten un borde.`,`Juntar lagos`],Tríos:[`El cerro solo toca el bosque.`,`¡Parque! Tres fichas en una esquina.`,`Mover el cerro`]};function ic(e,t,n,r){let{antes:i,despues:a}=nc(n,r),[o,s,c]=rc[r],l=r===`Calles`;e.innerHTML=`<button id="prueba" aria-labelledby="accionPrueba" aria-describedby="valorPrueba"><canvas aria-hidden="true"></canvas><span id="valorPrueba" aria-live="polite" aria-atomic="true"></span><span id="accionPrueba" class="primary"></span></button>`;let u=e.querySelector(`button`),d=e.querySelector(`canvas`),f=e.querySelector(`#valorPrueba`),p=e.querySelector(`#accionPrueba`),m=new tr(d);m.setSize(600,468);let h=l?8.7:9.85,g=h*d.height/d.width,_=new cn(-h/2,h/2,g/2,-g/2,.1,70),v=new ln,y=new Te;v.add(y);let b=new B({vertexColors:!0,side:2}),x=Vn({q:0,r:1}).x,S=Vn(i.celda),C=Vn(a.celda),w=matchMedia(`(prefers-reduced-motion: reduce)`).matches,T,E;function D(e){T&&Jn(T),T=new se;let n=Er(e.board,t);for(let{cell:t}of e.board.cells.values()){let r=n(t,b);T.add(r),t.q===e.celda.q&&t.r===e.celda.r&&(E=r)}v.add(T)}function O(e){let t=x+Math.max(0,S.x/2-x)*(1-e),n=r===`Tríos`?-1.95:-1.53;_.position.set(t,13,n+10),_.lookAt(t,0,n),m.render(v,_)}function k(e){if(!l&&!e)return;let t=r===`Tríos`?new W(x,0,-1):C.clone().lerp(Vn({q:l&&e?1:0,r:0}),.5);t.project(_);let n=d.getContext(`2d`);n.save(),n.translate((1+t.x)*d.width/2,(1-t.y)*d.height/2),n.beginPath(),n.arc(0,0,22,0,Math.PI*2),n.fillStyle=e?`#176148`:`#ab421f`,n.fill(),n.strokeStyle=`#fff7df`,n.lineWidth=3,n.stroke(),n.lineWidth=5,n.lineCap=`round`,n.lineJoin=`round`,n.stroke(new Path2D(e?`M-10 0l7 7 13-15`:`M-7-7L7 7M7-7L-7 7`)),n.restore()}function A(e){let t=e?a:i,{puntos:n,extra:r}=t.premio;D(t),O(Number(e)),k(e),(e||w)&&Jn(T),u.classList.toggle(`acierto`,e);let d=r?` · +`+r+(r===1?` turno`:` turnos`):``,m=e&&!i.premio.impedida?`<s aria-hidden="true">+`+i.premio.puntos+`</s> `:``,h=t.premio.impedida?`No encaja`:m+`+`+n+` pts`+d;f.innerHTML=`<strong>`+h+`</strong>`+(e?s:o),p.innerHTML=e?nn(`undo`)+`Repetir`:(l?nn(`turn`):``)+c,u.onclick=e?()=>A(!1):ee}function ee(){if(w)return A(!0);u.onclick=null;let e=performance.now();function t(n){if(!d.isConnected||!d.closest(`dialog[open]`))return;let r=Math.min(1,Math.max(0,(n-e)/360));if(r===1)return A(!0);let i=r*r*(3-2*r);E.position.lerpVectors(S,C,i),E.position.y+=.55*Math.sin(Math.PI*r),l&&(E.rotation.y=i*Math.PI/3),O(i),requestAnimationFrame(t)}requestAnimationFrame(t)}A(!1)}var ac=e=>document.getElementById(e),oc=e=>ac(e);function sc(e,t,n,r){return us(e,n)?`Listo para colocar`:e.completo&&!e.pedido?``:r&&!r.completa&&t.mano.includes(r.pieza)?`Necesitás otra variante de `+H[r.pieza]+`.`:ss(t,e)?e.indice===1?`Llevá las dos calles hasta la Plaza.`:`Conectá la calle al Muelle.`:t.actualizada?`Juntá las tres en una esquina sin cortes.`:`Juntá las tres en una esquina.`}function cc(e,t){if(e.pedido)return`+45 pts · ${gs(_s(t,e))}`;if(e.completo)return t.clasico?`✓ Completado`:`✓ Sello de `+e.nombre;if(t.infinito)return`+50 pts`;let n=t.actualizada?1:2;return`+50 pts · +${n} ${n===1?`turno`:`turnos`}`}function lc(e,t,n){if(us(t,e.previa)||t.espera)return``;if(n&&!e.editando){let e=n.completa?`Probar `+H[n.pieza]:nn(`fit`)+` Ver hueco`;return`<button id="verHueco" class="${n.completa?`probar`:``}">${e}</button>`}return e.partida.clasico||t.completo||t.pedido||e.partida.crecimiento&&t.progreso<t.pasos.length-1?``:t.abre?`<span class="desbloqueo"><span aria-hidden="true">${e.imagen(t.abre)}</span><span>Desbloqueás<b>${H[t.abre]}</b></span></span>`:`<span class="desbloqueo">Sello de `+t.nombre+`</span>`}function uc(e,t){let n=e.partida;if(n.clasico||e.editando)return``;let r=Ce(t.r).map(t=>{let r=n.regiones[t],i=(n.trazado?g:p)[t];return!r.inicio||r.cantidad>=i.meta?``:`<button data-region="${t}" aria-label="Ubicar ${i.titulo}, ${r.cantidad} de ${i.meta}. ${i.texto} +50 puntos">
      <span aria-hidden="true">${e.imagen(i.tipo)}</span>${i.titulo} <b>${r.cantidad}/${i.meta}</b>${nn(`fit`)}</button>`}).join(``);return r?`<div class="regionesActivas">${r}</div>`:``}function dc(e,t,n){if(t.inicioPueblo){let{valor:e,meta:n}=t.inicioPueblo;return`<figure class="ejemplo"><canvas role="img" aria-label="Un caserío con dos calles hacia un hueco libre"></canvas></figure>
      <p class="pista">Sumá Casas en cualquier lugar.</p>
      <div class="avanceCasas"><span aria-hidden="true">${Array.from({length:n},(t,n)=>n<e?`<i class="hecha"></i>`:`<i></i>`).join(``)}</span>
        <strong>${e}/${n} fichas</strong></div>`}if(t.espera){let{pieza:n,valor:r,meta:i,texto:a,cuenta:o}=t.espera;return`<figure class="piezaPendiente" aria-hidden="true">${e.imagen(n)}</figure>
      <p class="pista">${a}</p>
      <div class="avanceCasas"><progress aria-label="${t.nombre}" max="${i}" value="${Math.min(r,i)}"></progress>
        <strong>${o}</strong></div>`}let r=sc(t,e.partida,e.previa,n),{presentes:i}=ds(e.partida,t,n,e.previa),o=t.trio.map((e,t)=>{let n=i[t];return`<span class="${n?`presente`:`falta`}"><span class="lectura">${n?`En su lugar`:`Falta`} </span>`+(n?nn(`check`):``)+H[e]+`</span>`}).join(``),s=e.partida.clasico?``:`<div class="etapasRuta">`+t.pasos.map(n=>{let r=e.partida.logros[n]>0,i=!r&&n===t.indice;return`<span class="${r?`hecho`:i?`actual`:`futuro`}"><span class="lectura">${r?`Cumplido`:i?`Actual`:`Pendiente`} </span>`+(r?nn(`check`):``)+a[n].titulo+`</span>`}).join(``)+`</div>`,c=s?`<details class="rutaMeta">
    <summary>Cómo avanzar <span>${t.nombre} · ${t.progreso}/${t.pasos.length}</span></summary>
    ${Hs(e.partida,t.r)}${s}${uc(e,t)}
  </details>`:``;return`<figure class="ejemplo">
      <canvas role="img" aria-label="Tres fichas que comparten una esquina"></canvas>
      <figcaption class="receta">${o}</figcaption>
    </figure>
    ${r?`<p class="pista">`+r+`</p>`:``}
    <div class="pieMeta"><strong>${cc(t,e.partida)}</strong>${lc(e,t,n)}</div>
    ${c}`}function fc(e){if(e.infinito)return``;if(e.estrellas===3)return`¡Ganaste las tres estrellas!`;let t=e.metas[e.estrellas]-e.puntos;if(t>0)return`Te ${t===1?`falta 1 punto`:`faltan `+t+` puntos`} para la ${[`primera`,`segunda`,`tercera`][e.estrellas]} estrella.`;let n=3-e.sellos;return`Para la tercera estrella conseguí `+[n===1?`un sello`:n?n+` sellos`:``,e.puentes?``:`un enlace doble`].filter(Boolean).join(` y `)+`.`}function pc({partida:e,imagen:t,campana:n}){let r=e.metas.map((t,n)=>`<span class="${n>=e.estrellas?`sin`:``}">${nn(`star`)}${t}</span>`).join(``),i=`<button id="practicar"><span aria-hidden="true">${e.actualizada?t(`pueblo`,!0):t(`lago`)}</span>Practicar</button>`;if(e.infinito){let t=e.board.cells.size,n=e.objetivosGanados.length;return`<div class="total"><b>${e.puntos}</b><span class="lectura"> puntos</span></div>
      <dl class="resumenLibre"><div><dt>Fichas</dt><dd>${t}</dd></div>
      <div><dt>Objetivos<span class="lectura"> cumplidos</span></dt><dd>${n}</dd></div></dl>${i}`}return`<div class="total"><b>${e.puntos}</b> puntos</div>
    <div class="umbrales" aria-label="${e.estrellas} de 3 estrellas">${r}</div>
    <p class="pista">${fc(e)}</p>
    ${n?Js(n,t,!1):``}${i}`}function mc(e){let t=e.partida,n=t.metas.map((e,n)=>`<span class="${n>=t.estrellas?`sin`:``}">${nn(`star`)}</span>`).join(``);return`<button id="fotoFinal" aria-label="Ampliar y guardar la postal del mapa"><img alt="" hidden><span>Ver postal</span></button>
    <div class="resumenFinal"><b>${t.puntos} puntos</b><span aria-label="${t.estrellas} estrellas">${n}</span></div>
    ${e.ultimoLogro?`<p class="ultimoLogro">✓ Completaste `+e.ultimoLogro+`</p>`:``}
    ${e.campana?Js(e.campana,e.imagen,!0):``}
    <button id="verGanados" class="enlaceHoja">Cumplidos (${t.objetivosGanados.length})</button>`}function hc({partida:e,record:t,campana:n,imagen:r}){let i=`<dl>${`<div><dt>Récord</dt><dd>${n?.historial.reduce((e,t)=>Math.max(e,t.datos.puntos),t)??t} pts</dd></div><div><dt>Tríos distintos</dt><dd>${e.logros.filter(Boolean).length}/${e.clasico?3:9}</dd></div>`+(e.clasico?``:`<div><dt>Regiones</dt><dd>${e.regiones.filter((t,n)=>t.cantidad>=(e.trazado?g:p)[n].meta).length}/${g.length}</dd></div>`)+(e.estricto?`<div><dt>Retos del mapa</dt><dd>${e.retos}</dd></div>`:``)+(e.actualizada?`<div><dt>Casas conectadas</dt><dd>${e.servicios}</dd></div>
    <div><dt>Pedidos entregados</dt><dd>${e.entregas}</dd></div>
    <div><dt>Sellos</dt><dd>${e.sellos}/3</dd></div>
    <div><dt>Enlaces dobles</dt><dd>${e.puentes}</dd></div>`:``)}</dl>${e.actualizada&&!e.infinito&&e.estrellas<3?`<p>3ª estrella · ${e.metas[2]} pts · 3 sellos · 1 enlace doble</p>`:``}`;return e.infinito||!n?i:Js(n,r,e.fin)+Ys(n)+`<details><summary>Detalles de la partida</summary>${i}</details>`}function gc(e,t){let n=ac(`metas`),r=ac(`selectorRuta`),i=ac(`titulo`),a=ac(`lista`),o=e.partida.reto,s=e.metas[e.ruta],c=!1,l=e.partida.fin;oc(`otro`).onclick=()=>p(`postal`);function u(t){if(c=t===3&&!!o,!c){if(!e.metas[t])return p(`libreta`);s=e.metas[t],e.elegir(t)}p(`objetivo`)}function d(t,r){n.close(),t<3&&e.elegir(t),e.mostrarHueco(r)}function f(t){n.close(),e.localizar(t)}function p(m,h=!1){let g=m===`objetivo`,_=m===`resultado`;n.dataset.hoja=m;let v=m===`postal`;a.hidden=v,ac(`guardar`).hidden=ac(`postal`).hidden=!v;let y=m===`practica`;r.hidden=!y,r.setAttribute(`aria-label`,`Elegir práctica`),i.hidden=y,oc(`misDatos`).hidden=m!==`puntaje`&&!_,oc(`misDatos`).textContent=e.campana?`Bitácora`:`Detalles`,oc(`misDatos`).onclick=()=>p(`datos`);let b=g?()=>p(`libreta`):v||m===`datos`||y&&t!==`practica`?()=>p(t):m===`libreta`&&t===`resultado`?()=>p(`resultado`):e.volverMenu,x=oc(`atras`);if(x.hidden=!b,x.onclick=b??null,b&&(x.title=g?`Volver a Objetivos`:t===`resultado`?`Volver al resultado`:t===`puntaje`?`Volver al puntaje`:y?`Volver a Cómo jugar`:`Volver al menú`,x.setAttribute(`aria-label`,x.title)),n.oncancel=e=>{b&&(e.preventDefault(),b())},ac(`otro`).hidden=!(e.partida.moves&&m===`puntaje`),ac(`inicioFinal`).hidden=ac(`otra`).hidden=ac(`repetir`).hidden=!_,v)i.textContent=`Tu postal`,e.ampliar();else if(m===`libreta`)i.textContent=e.partida.fin?`Cumplidos`:`Objetivos`,Es(a,e,l,{elegir:u,probar:d,ubicar:f,cambiar:e=>{l=e,p(`libreta`,!0)}});else if(g){if(i.textContent=c&&o?o.titulo:s.titulo,c&&o){let t=!e.editando&&!e.previa?.reto?ms(e.partida):void 0,r=hs(e.partida,o),i=t?.pieza===`monte`&&e.partida.patron(`monte`)===`deshielo`?`Deshielo`:t&&H[t.pieza],s=o.meta>1?(nt(o.tipo)?`Mejor tramo `:``)+o.cantidad+`/`+o.meta+` · `:``,c=t?`<button id="verHueco" class="probar">Probar `+i+`</button>`:``;a.innerHTML=`<figure class="ejemplo"><canvas aria-hidden="true"></canvas>
          <figcaption>${o.texto}</figcaption></figure>
          <p class="pista">${e.previa?.reto?`✓ Listo para colocar`:s+gs(r)}</p>
          <div class="pieMeta"><strong>+${Vt(o)} pts</strong>${c}</div>
          ${nt(o.tipo)?`<details class="rutaMeta"><summary>Sobre el río</summary><p>`+ct[o.tipo].lugar+`</p></details>`:``}`,mr(a.querySelector(`canvas`),o,e.zona),t&&a.querySelector(`#verHueco`)?.addEventListener(`click`,()=>{n.close(),e.mostrarHueco({pieza:t.pieza,celda:t.celda,giroDeReto:t.giro,completa:!0,vecinas:[]})})}else{let t=s.inicioPueblo||s.espera||us(s,e.previa)?null:os(e.partida,s);a.innerHTML=dc(e,s,t),s.espera||Qs(a.querySelector(`canvas`),s,e.zona,e.partida.actualizada),t&&a.querySelector(`#verHueco`)?.addEventListener(`click`,()=>d(s.r,t));for(let e of a.querySelectorAll(`[data-region]`))e.onclick=()=>f(Number(e.dataset.region))}}else if(y){i.textContent=`Practicar`;let t=tc(e.partida).map(t=>{let i=document.createElement(`button`);return i.textContent=t,i.onclick=()=>{for(let e of r.children)e.setAttribute(`aria-pressed`,String(e===i));ic(a,e.zona,e.partida,t),n.scrollTop=0},i});r.replaceChildren(...t),t[0].click()}else if(m===`datos`)i.textContent=e.campana?`Bitácora`:e.partida.fin?`Resultados`:`Mi partida`,a.innerHTML=hc(e);else if(i.textContent=_?`Tu mapa`:`Puntaje`,a.innerHTML=_?mc(e):pc(e),_){e.campana&&(oc(`otra`).textContent=(e.campana.lugar===e.campana.proxima.lugar?`Otro mapa en `:`Seguir a `)+e.campana.proxima.lugar,oc(`repetir`).textContent=`Repetir como práctica`),oc(`verGanados`).onclick=()=>p(`libreta`);let t=oc(`fotoFinal`);t.onclick=()=>p(`postal`);let r=t.querySelector(`img`);requestAnimationFrame(()=>requestAnimationFrame(()=>{r.isConnected&&n.open&&!a.hidden&&(r.src=e.foto(),r.hidden=!1)}))}else oc(`practicar`).onclick=()=>p(`practica`);n.open||n.showModal(),(h?a.querySelector(`.estadoObjetivos [aria-pressed="true"]`):y?r.querySelector(`[aria-pressed="true"]`):i)?.focus({preventScroll:!0}),n.scrollTop=0}t===`objetivo`?e.abrirRuta!==void 0&&!e.partida.fin?u(e.abrirRuta):p(`libreta`):p(t)}var _c=`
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
`,vc=class{material=new B({vertexColors:!0,side:2});reloj={value:0};visibles=new Set;ultimo=-1/0;constructor(){this.material.onBeforeCompile=e=>{e.uniforms.tiempoLago=this.reloj,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float calado; varying vec4 vLago;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          vLago = vec4((modelMatrix * vec4(transformed, 1.0)).xyz, (calado - 1.0) / 254.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+_c).replace(`#include <opaque_fragment>`,`
          if (vLago.w >= 0.0) {
            vec3 sol = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.001));
            outgoingLight = superficieLago(outgoingLight, sol);
          }
          #include <opaque_fragment>`)}}incluir(e){e.material=this.material,e.layers.enable(1),e.onBeforeRender=()=>this.visibles.add(e)}cuadro(e,t){this.visibles.clear(),this.avanzar(e,t)}avanzar(e,t){t||(this.reloj.value+=Math.max(0,Math.min(120,e-this.ultimo))*.001),this.ultimo=e}animar(e,t,n,r){if(!this.visibles.size||e-this.ultimo<1e3/16)return;this.avanzar(e,!1);let i=r.layers.mask,a=t.autoClear,o=n.matrixWorldAutoUpdate;try{r.layers.set(1),t.autoClear=n.matrixWorldAutoUpdate=!1;for(let{geometry:e}of this.visibles)e.setDrawRange(e.userData.inicioAgua,1/0);t.render(n,r)}finally{for(let{geometry:e}of this.visibles)e.setDrawRange(0,1/0);r.layers.mask=i,t.autoClear=a,n.matrixWorldAutoUpdate=o}}},yc=e=>Fr(e,0,1),bc=2*Math.PI,xc=(e,t)=>.56+.28*Math.sin(e*.78-t)+.16*Math.cos(e*1.63-t*2);function Sc(e){let t=document.createElement(`canvas`);t.width=t.height=32;let n=t.getContext(`2d`),r=n.createRadialGradient(16,16,0,16,16,16),i=e?`187,200,230`:`255,249,233`;return r.addColorStop(0,`rgba(`+i+`,1)`),r.addColorStop(.49,`rgba(`+i+`,0.63)`),r.addColorStop(1,`rgba(`+i+`,0)`),n.fillStyle=r,n.fillRect(0,0,32,32),t}var Cc=class{copas=[];bocas=[];hogares=[];hojas=[];plumas=[];pendiente=!0;inicio=-1/0;sync(e,t){this.pendiente=!0,this.bocas=e,this.copas=[];for(let e of t.children){let t=e.children.at(-1);if(!(t instanceof P))continue;let{rodales:n,arboles:r}=t.geometry.userData,i=n?.findIndex(e=>e.especie===`lenga`||e.especie===`nire`);if(i===void 0||i<0||!r?.[i])continue;let a=r[i];this.copas.push(new W(a.x,a.y+(n[i].especie===`lenga`?.95:.65),a.z).add(e.position))}}invalidar(){this.pendiente=!0}encuadrar(e){this.pendiente=!1;let t=e.focal/e.distance,{left:n,right:r,top:i,bottom:a}=e.area,o=(e,t,o=0)=>e>n-o&&t>i-o&&e<r+o&&t<a+o;if(this.hogares.length=this.hojas.length=0,!(t<10)){if(t>15)for(let t of this.bocas){let n=e.project(t);if(!n.visible||!o(n.x,n.y,16))continue;let r=e.focal/t.distanceTo(e.cam.position);if(!(r<12||this.hogares.some(e=>(n.x-e.x)**2+(n.y-e.y)**2<Math.max(46,1.46*r)**2))&&(this.hogares.push({x:n.x,y:n.y,fase:t.x*2.33+t.z*3.17,escala:r}),this.hogares.length>=14))break}if(t>24&&e.tilt>.46)for(let t of this.copas){let n=e.project(t);if(n.visible&&o(n.x,n.y,-10)&&this.hojas.push(t),this.hojas.length===6)break}}}draw(e,t,n,r,i,a,o){if(o){this.inicio=n;return}if(this.pendiente&&this.encuadrar(t),!this.hogares.length&&!this.hojas.length)return;let s=yc((n-this.inicio)*1.9),c=t.focal/t.distance;if(e.save(),this.hogares.length){let a=this.plumas[Number(r)]??=Sc(r),o=Math.cos(t.yaw)-.24*Math.sin(t.yaw),c=(Math.sin(t.yaw)+.24*Math.cos(t.yaw))*Math.sin(t.tilt),l=Math.cos(t.tilt);for(let t of this.hogares){let r=xc(n,t.fase*.14),u=s*(i?.36:.24)*yc((t.escala-12)/25)*(.63+.37*Math.sin(n*.7+t.fase));for(let i=0;i<5;i++){let s=n*.29+t.fase+i/5,d=s-Math.floor(s),f=d*d*(.25+.59*r)+.046*d*Math.sin(n+t.fase-d*6),p=t.x+f*o*t.escala,m=t.y+(f*c-d*l*.96)*t.escala,h=(.053+.15*d)*t.escala;e.globalAlpha=u*(1-d)*yc(d*9),e.drawImage(a,p-h,m-h,2*h,2*h)}}}if(this.hojas.length&&!i&&!r&&n%17<4.2){let r=this.hojas[Math.floor(n/17)%this.hojas.length],i=new W;for(let o=0;o<3;o++){let l=(n%17-o*.43)/3.3;if(l<=0||l>=1)continue;let u=8*l+o*1.9,d=t.project(i.set(r.x+1.39*l+.14*Math.sin(u),r.y+.16+.27*Math.sin(u)-.54*l,r.z+.32*l+.17*Math.cos(u))),f=Fr(.031*c,1.2,4);e.fillStyle=a?o?`#ffbd50`:`#ed722b`:o?`#e4d36c`:`#bedd72`,e.globalAlpha=.86*s*Math.sin(l*Math.PI),e.beginPath(),e.ellipse(d.x,d.y,f,f*(.18+.29*Math.abs(Math.sin(u*1.8))),u*1.3,0,bc),e.fill()}}e.restore()}},wc=e=>{let t=lt(e?.def);return t===`lago`||t===`pradera`||t===`turbal`};function Tc(e,t,n,r,i,a){let o=.11+.72*r*Math.sin(n)+t*i,s=-.08+r*Math.sin(n-.72)+t*i,c=.48*Math.sin(t*a-o),l=c+.52*Math.sin(t*a-s),u=c*.4+l*.6,d=.095*r*(1-Math.sin(n-.72));e.fillStyle=`#263038`,e.beginPath(),e.moveTo(-.18,0),e.quadraticCurveTo(-.26,c,-.29-d,u),e.lineTo(-.31-d,(u+l)/2),e.lineTo(-.22-d,u),e.lineTo(-.23-d,l*.96),e.lineTo(-.15-d,u),e.lineTo(-.13-d,l),e.quadraticCurveTo(.16,c,.15,0),e.fill(),e.fillStyle=t<0?`#a7a9a2`:`#818c8d`,e.beginPath(),e.moveTo(-.14,0),e.lineTo(-.13,c),e.lineTo(-.04-d*.4,u),e.quadraticCurveTo(.12,c,.15,0),e.fill()}function Ec(e,t,n,r){let i=t*(16+.42*n)+n*2.2,a=Fr(.46+1.26*Math.cos(t*1.9+n*.81),0,1),o=.12*Math.sin(t*1.16+n*.25);Tc(e,-1,i,a,o,r),e.fillStyle=`#904737`,e.beginPath(),e.moveTo(-.25,0),e.lineTo(-.64,.07),e.lineTo(-.67,.02),e.lineTo(-.24,-.04),e.fill(),e.fillStyle=`#252e35`,e.beginPath(),e.moveTo(-.42,-.06),e.quadraticCurveTo(.14,-.18,.24,0),e.quadraticCurveTo(.12,.18,-.42,.06),e.lineTo(-.37,0),e.fill(),e.fillStyle=`#eed196`,e.beginPath(),e.moveTo(.07,-.1),e.quadraticCurveTo(.29,-.05,.42,-.12),e.quadraticCurveTo(.56,-.16,.55,-.01),e.quadraticCurveTo(.35,0,.22,.08),e.lineTo(.07,.07),e.fill(),e.fillStyle=`#262930`,e.beginPath(),e.moveTo(.46,-.07),e.quadraticCurveTo(.76,-.12,.87,.13),e.quadraticCurveTo(.68,-.02,.46,.02),e.fill(),Tc(e,1,i,a,o,r)}function Dc(e,t,n){let{left:r,right:i,top:a,bottom:o}=t.area,s=1/0,c;for(let n of e.cells.values()){if(!wc(n))continue;let{x:e,y:l,visible:u}=t.project(Vn(n.cell));if(!u||e<r||e>i||l<a||l>o)continue;let d=(e-(i+r)/2)**2+(l-(o+a)/2)**2;d<s&&(s=d,c=n)}if(!c)return;let l=Vn(c.cell,2.25),u=t.focal/l.distanceTo(t.cam.position),d=n%2?-1:1,f=t.yaw+.22*Math.cos(n*2.2),p=new W(Math.cos(f)*d,0,-Math.sin(f)*d);return{centro:l,frente:p,lado:new W(-p.z,0,p.x),cell:c.cell,ancho:(i-r)/u,envergadura:Fr(.52*u,12,i-r<600?24:34)/u}}var Oc=class{board;pasada=-1;ruta;pausa=-1/0;pos=new W;sync(e){this.board=e,this.ruta&&!wc(e.get(this.ruta.cell))&&(this.ruta=void 0)}draw(e,t,n,r){if(!r||!this.board){this.pausa=n;return}let i=(n-18)%76;if(i<0||i>=8||t.focal/t.distance<6)return;let a=Math.floor((n-18)/76);if(a!==this.pasada&&(this.pasada=a,this.ruta=Dc(this.board,t,a)),!this.ruta)return;let{centro:o,frente:s,lado:c,ancho:l,envergadura:u}=this.ruta,d=.93*Fr(Math.min(i,8-i,n-this.pausa)*1.6,0,1),f=1+(a+1)%3;for(let n=f-1;n>=0;n--){let r=i-4-n*.13,a=n?(.49+.88*n)*u:0,f=(n===0?0:n===1?1.11:-1.02)*u,p=this.pos.copy(o).addScaledVector(s,r*l*.15-a).addScaledVector(c,f+l*.026*Math.sin(r*.87));p.y+=u*(.24*Math.sin(r*1.25)-n*.08);let m=t.project(p);if(!m.visible)continue;let h=p.distanceTo(t.cam.position),g=Math.asin(Fr((t.cam.position.y-p.y)/h,-1,1)),_=Math.min(18,u*t.focal/(2*h)),v=t.project(p.add(s).addScaledVector(c,.15*Math.cos(r*.87))),y=v.x-m.x,b=v.y-m.y;e.save(),e.globalAlpha=d,e.translate(m.x,m.y),e.rotate(Math.atan2(b,y)),e.scale(_,y<0?-_:_),Ec(e,i,n,g),e.restore()}}},kc=e=>on(e.q,e.r,2),Ac=3.2,jc=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Mc=(e,t,n)=>({x:e.x+(t.x-e.x)*n,z:e.z+(t.z-e.z)*n});function Nc(e,t,n=.12){let r=e.map(kc),i=1/0,a=-1/0,o=1/0,s=-1/0;for(let[e,t]of r)i=Math.min(i,e-2.4),a=Math.max(a,e+2.4),o=Math.min(o,t-2.4),s=Math.max(s,t+2.4);let c=Math.ceil((a-i)/n),l=Math.ceil((s-o)/n);if(c*l>15e5)return;let u=new Uint8Array(c*l),d=e=>Math.round((e-i)/n),f=e=>Math.round((e-o)/n);for(let[e,t]of r)for(let r=f(t-2);r<=f(t+2);r++){let a=Math.min(qn,2*qn-Math.sqrt(3)*Math.abs(o+r*n-t));a>0&&u.fill(255,r*c+Math.ceil((e-a-i)/n),r*c+Math.floor((e+a-i)/n)+1)}for(let e of t){let{x:t,z:n}=e.position,r=e.geometry.getAttribute(`position`).array;for(let e=0;e<r.length;e+=9){if(Math.max(r[e+1],r[e+4],r[e+7])<=-.26+.018)continue;let i=Math.max(0,d(t+Math.min(r[e],r[e+3],r[e+6]))),a=Math.min(c-1,d(t+Math.max(r[e],r[e+3],r[e+6])));if(a<i)continue;let o=Math.max(0,f(n+Math.min(r[e+2],r[e+5],r[e+8]))),s=Math.min(l-1,f(n+Math.max(r[e+2],r[e+5],r[e+8])));for(let e=o;e<=s;e++)u.fill(0,e*c+i,e*c+a+1)}}for(let e=c;e<u.length;e++)u[e]&&(u[e]=Math.min(u[e],u[e-1]+3,u[e-c]+3,u[e-c-1]+4,u[e-c+1]+4));for(let e=u.length-c-1;e>=0;e--)u[e]&&(u[e]=Math.min(u[e],u[e+1]+3,u[e+c]+3,u[e+c-1]+4,u[e+c+1]+4));let p=e=>({x:i+e%c*n,z:o+Math.floor(e/c)*n}),m=e=>u[f(e.z)*c+d(e.x)],h=new Int32Array(u.length),g=new Int32Array(u.length),_=[1,c,-1,-c,c+1,c-1,-c+1,-c-1];function v(e,t,r,i=20){let[a,o]=kc(e),[s,l]=kc(t),y=0;g.fill(-1);for(let e=f(o-1.5);e<=f(o+1.5);e++)for(let t=d(a-1.5);t<=d(a+1.5);t++){let n=e*c+t;u[n]>=i&&jc(p(n),{x:a,z:o})<1.5&&(h[y++]=n,g[n]=n)}for(let e=0;e<y;e++){let t=h[e];if(u[t]>=i&&Math.abs(t%c-d(s))<=Math.ceil(1.5/n)&&jc(p(t),{x:s,z:l})<1.5){let e=[p(t)];for(;g[t]!==t;)t=g[t],e.push(p(t));let i=Pc(e.reverse(),e=>m(e)>=r,n*(r/Math.sqrt(10)-1.65),n);return i.escala=Fc(i,m,n),i}for(let e of _){let n=t+e;u[n]>=r&&g[n]<0&&(g[n]=t,h[y++]=n)}}if(i>r)return v(e,t,r,r)}return v}function Pc(e,t,n,r){let i=[e[0]];for(let n=0;n<e.length-1;){let a=Math.min(e.length-1,n+48);for(;a>n+1;a--){let r=4*(a-n),i=1;for(;i<r&&t(Mc(e[n],e[a],i/r));)i++;if(i===r)break}let o=Math.ceil(jc(e[n],e[a])/(r*.4));for(let t=1;t<=o;t++)i.push(Mc(e[n],e[a],t/o));n=a}for(let e=0;e<32;e++)for(let e=1;e<i.length-1;e++){let n=Mc(i[e-1],i[e+1],.5);t(n)&&(i[e]=n)}let a=[0];for(let e=1;e<i.length;e++)a.push(a[e-1]+jc(i[e-1],i[e]));let o=a[a.length-1],s=Math.ceil(o/.04),c=[],l=1;for(let e=0;e<s;e++){let t=e*o/s;for(;a[l]<=t;)l++;c.push(Mc(i[l-1],i[l],(t-a[l-1])/(a[l]-a[l-1])))}return c.push(i[i.length-1]),{puntos:c,paso:o/s,largo:o,radio:n,escala:n}}function Fc(e,t,n){let r=e=>n*(t(e)/Math.sqrt(10)-1.65),i=Math.min(.56,r(e.puntos[0]),r(e.puntos[e.puntos.length-1])),a={x:0,z:0},o={x:0,z:0},s={x:0,z:0};for(let t=0;t<e.puntos.length&&i>e.radio;t++){let n=e.puntos[t];Bc(e,t*e.paso-.34,a),Bc(e,t*e.paso+.34,o);let c=jc(a,o),l=(o.x-a.x)/c,u=(o.z-a.z)/c;for(let e=-10;e<=10;e++)if(s.x=n.x+l*i*e/10,s.z=n.z+u*i*e/10,r(s)<i*.37){i-=.04,t--;break}}return Math.max(e.radio,i)}function Ic(e,t,n,r){let i=[];for(let[n,r]of t)r>=0&&i.push(Bt(e.cells.get(n).cell,r));let a=new Set;for(let t of i){if(a.has(V(t))||r?.has(V(t)))continue;let o=[t];a.add(V(t));for(let t of o)for(let n of He(t))!a.has(V(n))&&e.get(n)?.def.kind===`lago`&&(a.add(V(n)),o.push(n));if(o.length<16)continue;let s=new Set(o.map(V)),c=i.filter(e=>s.has(V(e))),l=c.flatMap((e,t)=>c.slice(t+1).map(t=>({a:e,b:t,d:Ft(e,t)}))).filter(({d:e})=>e>=3).sort((e,t)=>t.d-e.d);if(!l.length)continue;let u=Nc(o,n);if(u)for(let e of[18,15,12,10])for(let{a:t,b:n}of l){let r=t.q>n.q||t.q===n.q&&t.r>n.r,i=r?u(n,t,e):u(t,n,e);if(i)return r&&i.puntos.reverse(),i}}}function Lc(){let e=new Dn,t=16773583,n=11426346,r=1129288,i=15025184,a=[[0,.98],[.28,.57],[.34,.19],[.33,-.61],[.23,-.88],[-.23,-.88],[-.33,-.61],[-.34,.19],[-.28,.57]],o=(t,n,r)=>{let[i,o]=a[t%a.length];return e.punto(r*i,n,r*o)};for(let r=0;r<a.length;r++)e.cara(i,o(r,-.06,.84),o(r,.11,.94),o(r+1,.11,.94),o(r+1,-.06,.84)),e.cara(t,o(r,.11,.94),o(r,.24,1),o(r+1,.24,1),o(r+1,.11,.94)),e.cara(n,o(r,.24,1),[0,.24,0],o(r+1,.24,1));e.caja(r,0,.365,-.08,.49,.25,1.2),e.caja(t,0,.27,-.08,.52,.07,1.22);for(let n=0;n<=5;n++)e.caja(t,0,.381,-.68+.24*n,.51,.2,.03);e.caja(t,0,.48,-.08,.57,.074,1.32),e.caja(2454657,0,.605,.235,.38,.18,.355),e.caja(t,0,.703,.235,.46,.06,.45),e.caja(16492315,0,.65,-.185,.16,.27,.19),e.caja(r,0,.795,-.185,.17,.075,.2);for(let t of[-.17,.17])e.caja(i,t,.566,-.45,.125,.11,.3);return e.caja(n,0,.46,-.78,.025,.48,.025),e.cara(i,[0,.7,-.78],[0,.57,-.78],[.07,.61,-.99]),new P(e.terminar(),new B({vertexColors:!0,side:2}))}var Rc=12;function zc(){let e=new pn;e.setAttribute(`position`,new de(new Float32Array(156),3));let t=[];for(let e=0;e<48;e+=2)t.push(e,e+1,e+4,e+1,e+5,e+4);e.setIndex(t);let n=new P(e,new Qt({color:12910584,side:2,transparent:!0,opacity:.78,depthWrite:!1}));return n.frustumCulled=!1,n}function Bc(e,t,n){let r=Math.max(0,Math.min(e.puntos.length-1,t/e.paso)),i=Math.min(Math.floor(r),e.puntos.length-2),a=e.puntos[i],o=e.puntos[i+1];n.x=a.x+(o.x-a.x)*(r-i),n.z=a.z+(o.z-a.z)*(r-i)}var Vc=class{grupo=new se;barco;estela=zc();ruta;firma=``;ultimo=-1/0;reloj=0;p={x:0,z:0};a={x:0,z:0};b={x:0,z:0};constructor(e=Lc()){this.barco=e,this.grupo.visible=!1,this.grupo.add(this.barco,this.estela)}sync(e,t,n,r){let i=[];if(e.cells.size>=18&&t.size>=2)for(let t of n){let n=e.get(t.userData.cell)?.def.kind;(n===`lago`||n===`linde`)&&i.push(t)}let a=i.length?i.map(e=>e.geometry.id).join(`,`)+`/`+(r?.values().next().value??``):``;this.firma!==a&&(this.firma=a,this.seguir(a?Ic(e,t,i,r):void 0))}seguir(e){let t=this.ruta;this.ruta=e,this.grupo.visible=!!this.ruta,this.ruta&&(this.barco.scale.setScalar(this.ruta.escala),t?(Math.abs(this.ruta.largo-t.largo)>.05||jc(this.ruta.puntos[0],t.puntos[0])>.1)&&this.reubicar(this.ruta):this.reloj=this.ruta.largo*.38,this.dibujar(this.ruta))}reubicar(e){let t=0,n=1/0;for(let r=0;r<e.puntos.length;r++){let i=jc(this.barco.position,e.puntos[r]);i<n&&(n=i,t=r*e.paso)}let r=Math.cos(this.rumbo(e,t,.34)-this.barco.rotation.y)<0,i=Math.max(0,Math.min(e.largo,r?e.largo-t:t)),a=i<.5?Math.sqrt(2*i):i>e.largo-.5?e.largo+1-Math.sqrt(2*(e.largo-i)):i+.5;this.reloj=a+(r?e.largo+1+Ac:0)}get posicion(){return this.grupo.visible?this.barco.position:void 0}tick(e,t){return!this.ruta||t||e-this.ultimo<50?!1:(this.reloj+=Math.min(.1,(e-this.ultimo)/1e3),this.ultimo=e,this.dibujar(this.ruta),!0)}rumbo(e,t,n){return Bc(e,t-n,this.a),Bc(e,t+n,this.b),Math.atan2(this.b.x-this.a.x,this.b.z-this.a.z)}dibujar(e){let t=e.largo+1,n=t+Ac,r=this.reloj%n,i=this.reloj%(n*2)<n,a=Math.max(0,Math.min(r,1,t-r)),o=r<1?r*r/2:r<t-1?r-.5:e.largo-a*a/2,s=Math.max(0,(r-t)/Ac),c=i?o:e.largo-o;Bc(e,c,this.p),this.barco.position.set(this.p.x,sr+.008*Math.sin(this.reloj*3),this.p.z);let l=this.rumbo(e,c,.34)+(i?0:Math.PI)+Math.PI*s*s*(3-2*s);if(this.barco.rotation.set(0,l,.023*Math.sin(this.reloj*2.3),`YXZ`),this.estela.visible=a>.1,!this.estela.visible)return;this.estela.material.opacity=.79*a;let u=this.estela.geometry.getAttribute(`position`);for(let t=0;t<=Rc;t++){let n=t/Rc,r=c+(i?-1:1)*e.radio*(.15+n*2.85)*a;Bc(e,r,this.p);let o=this.rumbo(e,r,.18);for(let r=0;r<4;r++){let i=(r%2?.135:-.05)*(1-n),a=(r<2?-1:1)*e.radio*(.32+.57*n+i);u.setXYZ(4*t+r,this.p.x+Math.cos(o)*a,sr+.021,this.p.z-Math.sin(o)*a)}}u.needsUpdate=!0}},Hc=e=>lt(e.def),Uc=e=>Hc(e)===`pueblo`||Hc(e)===`soto`;function Wc(e){let t=new Map;for(let n of e.cells.values()){if(!Uc(n)||t.has(n))continue;let r=t.size,i=[n];t.set(n,r);for(let n of i)for(let a=0;a<6;a++){let o=e.get(Bt(n.cell,a));o&&Uc(o)&&!t.has(o)&&(t.set(o,r),i.push(o))}}return t}function Gc(e,t){let n=[t.cell];for(;e.has(t);)t=e.get(t),n.push(t.cell);return n}function Kc(e,t,n){let r=[];if(n.size<2)return r;let i=new Map;for(let[r,a]of e.cells){if(!n.has(a))continue;let o=t.get(r);if(o===void 0||o<0)continue;let s=e.get(Bt(a.cell,o));s&&Hc(s)===`lago`&&i.set(s,a.cell)}let a=new Set;for(let t of i.keys()){if(a.has(t))continue;let n=[t];a.add(t);for(let t of n)for(let r=0;r<6;r++){let i=e.get(Bt(t.cell,r));i&&Hc(i)===`lago`&&!a.has(i)&&(a.add(i),n.push(i))}let o=n.filter(e=>i.has(e)),s=o.find(e=>o.some(t=>Ft(e.cell,t.cell)>=2));if(!s)continue;let c=[s],l=new Map;for(let t of c){if(i.has(t)&&Ft(t.cell,s.cell)>=2){r.push([i.get(s),...Gc(l,t).reverse(),i.get(t)]);break}for(let n=0;n<6;n++){let r=e.get(Bt(t.cell,n));r&&r!==s&&Hc(r)===`lago`&&!l.has(r)&&(l.set(r,t),c.push(r))}}}return r}function qc(e,t=gt(e)){let n=Wc(e),r=new Map,i=new Map,a=new Set,o=[...n.keys()].filter(e=>Hc(e)===`pueblo`),s=new Map(o.map(e=>[e,n.get(e)])),c=new Map;for(let t of o)for(let n=0;n<6;n++){let l=e.get(Bt(t.cell,n));if(!l||!Ie(t,l,n))continue;let u=Hc(l);if(u===`linde`&&a.add(l),u===`mercado`&&!i.has(l)&&i.set(l,[...Gc(c,t).reverse(),l.cell]),u!==`pradera`&&u!==`monte`&&u!==`pueblo`)continue;let d=s.get(t),f=s.get(l);if(f===void 0)s.set(l,d),c.set(l,t),o.push(l);else if(d!==f){let e=Math.min(d,f)+`/`+Math.max(d,f);r.has(e)||r.set(e,[...Gc(c,t).reverse(),...Gc(c,l)])}}return{caminos:[...r.values()],ferris:Kc(e,t,a),repartos:[...i.values()]}}var Jc=1198674,Yc=11809571,Xc=16293161,Zc=2371895,Qc=new B({vertexColors:!0,side:2});function $c(t){let n=new Dn,r=t?Jc:Yc;for(let e of[-1,1])for(let t of[-.117,.117]){let r=(n,r,i)=>[e*r,.032+i*Math.cos(n*Math.PI/4),t+i*Math.sin(n*Math.PI/4)];for(let e=0;e<8;e++)n.cara(Zc,r(e,.06,.032),r(e+1,.06,.032),r(e+1,.087,.032),r(e,.087,.032)),n.cara(Zc,r(e,.087,.032),r(e+1,.087,.032),r(e+1,.087,.015),r(e,.087,.015)),n.cara(L,r(e,.087,.015),r(e+1,.087,.015),r(e,.087,0))}n.caja(r,0,.068,0,.163,.06,.36);let i=t?.1:.31,a=.14-i/2;n.caja(L,0,.109,a,.164,.029,i),n.caja(tn,0,.144,a,.154,.05,i);for(let e=0;e<=(t?1:5);e++)n.caja(L,0,.143,.135-e*(t?.09:.06),.16,.05,.009);n.caja(L,0,.172,a,.17,.017,i+.014),n.caja(Zc,0,.069,.18,.07,.031,.006),n.caja(L,0,.043,.182,.167,.013,.012);for(let e of[-1,1])n.caja(16772504,e*.055,.079,.181,.021,.02,.007),n.caja(16731431,e*.059,.066,-.181,.02,.015,.006);if(t)for(let e of[-1,1])for(let t of[-1,1])n.caja(11957561,e*.039,.117,t*.052-.07,.073,.041,.098),n.caja(t===e?Xc:9877066,e*.039,.14,t*.052-.07,.061,.012,.084);else{n.caja(Jc,0,.183,.134,.101,.027,.025),n.caja(me,0,.184,.148,.081,.01,.005);for(let t of[-1,1])n.caja(e,t*.063,.188,-.075,.008,.018,.153);n.caja(10578486,-.028,.199,-.093,.05,.036,.094),n.caja(Xc,.023,.199,-.094,.046,.033,.076)}let o=new P(n.terminar(),Qc);return o.name=t?`Reparto del Mercado`:`Colectivo`,o}function el(){let e=new Dn;for(let t of[-1,1]){let n=.22*t;e.caja(Jc,n,.04,-.1,.2,.22,1.5);for(let t of[-1,1]){let r=n+.1*t;e.cara(Jc,[r,-.07,.65],[n,.01,.88],[n,.15,.93],[r,.15,.65])}e.cara(L,[n-.1,.15,.65],[n+.1,.15,.65],[n,.15,.93])}e.caja(L,0,.17,-.075,.675,.077,1.55),e.caja(tn,0,.334,-.04,.476,.265,1.16);for(let t=0;t<=5;t++)e.caja(L,0,.332,t*.226-.605,.49,.26,.03);e.caja(Xc,0,.49,-.04,.594,.067,1.282),e.caja(L,0,.551,.09,.24,.06,.413),e.caja(Zc,0,.615,.14,.03,.18,.03);for(let t of[-1,1]){e.caja(Jc,.31*t,.3,-.079,.018,.02,1.486);for(let n of[-.8,-.3,.2,.65])e.caja(Jc,.31*t,.255,n,.02,.1,.02);e.caja(Yc,.172*t,.56,-.328,.084,.096,.34)}let t=new P(e.terminar(),Qc);return t.name=`Ferri`,t}function tl(e,t){let n=[],r=[];function i(e,t,i){let a=new W(e,t,i),o=n.at(-1),s=o?a.distanceTo(o):0;o&&s<1e-4||(n.push(a),r.push((r.at(-1)??0)+s))}for(let[n,r]of t.entries()){let a=e.get(r),o=e=>e?He(r).findIndex(t=>t.q===e.q&&t.r===e.r):-1,s=o(t[n-1]),c=o(t[n+1]),[l,u]=on(r.q,r.r,2),d=A(a);if(lt(a.def)===`monte`){let t=xr(a,e);if(!t)return;s!==d[0]&&t.puntos.reverse();for(let e of t.puntos)i(l+e.x,e.y,u+e.z);continue}let f=Ee(a),p=f===`ribera`,m=p?void 0:Hn(a,e),h=d[0]??a.rot,g=f===`curva`?Mr:f===`acceso`?.1:f===`cruce`&&lt(a.def)===`pradera`?.175:.36,_=s<0||c<0?.84:p?.22:g,v=(e,t)=>{let[n,r]=cr(e),o=m?.salidas[e],s=o?Nr(a,e,h,o.piso):0;for(let e=0;e<=16;e++){let a=_+(qn-_)*(t?16-e:e)/16,o=ir(a,g,s),c=p?.045+.12*Math.max(0,Math.min(1,(1.193-a)/.4)):.045;i(l+a*n-o*r,c,u+a*r+o*n)}};if(s>=0&&v(s,!0),s>=0&&c>=0){let[e,t]=cr(s),[n,r]=cr(c);for(let a=1;a<12;a++){let o=a/12,s=1-o;i(l+_*(e*s*s+n*o*o),p?.168:.047,u+_*(t*s*s+r*o*o))}}c>=0&&v(c,!1)}let a=r[r.length-1];return{largo:a,situar(e,t){let i=Math.max(0,Math.min(t,a)),o=0,s=r.length-1;for(;s-o>1;){let e=o+s>>1;i>r[e]?o=e:s=e}return e.lerpVectors(n[o],n[s],(i-r[o])/(r[s]-r[o]))}}}var nl=class{mesh;camino;firma=``;tiempo=0;a=new W;b=new W;constructor(e){this.mesh=$c(e),this.mesh.visible=!1}sync(e,t){let n=t?.map(t=>{let n=e.get(t);return[V(t),n.def.id,n.rot,$t(n.def),Ee(n),...A(n)].join(`:`)}).join(`/`)??``;if(n===this.firma)return;let r=this.firma;this.firma=n,this.camino=t&&tl(e,t),this.mesh.visible=!!this.camino,this.camino&&(r||(this.tiempo=this.camino.largo*.63),this.avanzar(0))}avanzar(e){if(!this.camino)return!1;this.tiempo+=e;let{largo:t,situar:n}=this.camino,r=t/.74+.5,i=r+2.6,a=this.tiempo%i,o=this.tiempo%(i*2)>=i,s=Math.max(0,r-a),c=a<.5?.74*a*a:s<.5?t-.74*s*s:.74*(a-.25),l=o?t-c:c,u=Math.max(0,Math.min(1,(a-r-.4)/1.8)),d=n(this.a,l-.116),f=n(this.b,l+.116),p=Math.atan2(f.x-d.x,f.z-d.z)+(o?Math.PI:0)+Math.PI*u*u*(3-2*u),m=Math.atan2(f.y-d.y,Math.hypot(d.x-f.x,d.z-f.z));return n(this.mesh.position,l),this.mesh.position.y=(d.y+f.y)/2,this.mesh.rotation.set(o?m:-m,p,0,`YXZ`),!0}},rl=class{grupo=new se;activas={caminos:[],repartos:[],ferris:[]};lago;colectivo=new nl(!1);reparto=new nl(!0);ferri=new Vc(el());firma=``;ultimo=-1/0;constructor(){this.grupo.add(this.colectivo.mesh,this.reparto.mesh,this.ferri.grupo)}sync(e,t,n){let{caminos:r,repartos:i,ferris:a}=qc(e,t),o=r[0],s=new Set(o?.map(V)),c=i.find(e=>e.every(e=>!s.has(V(e))));this.colectivo.sync(e,o),this.reparto.sync(e,c),this.activas.caminos=this.colectivo.mesh.visible?[o]:[],this.activas.repartos=c&&this.reparto.mesh.visible?[c]:[];let l=a.length?[...n].filter(t=>{let n=e.get(t.userData.cell)?.def.kind;return n===`lago`||n===`linde`}):[],u=a.map(e=>e.map(V).join(`:`)).join(`/`)+`|`+l.map(e=>e.geometry.id).join(`,`);if(this.firma===u)return;this.firma=u,this.lago=void 0,this.activas.ferris=[];let d=new Set(l.map(e=>V(e.userData.cell)));for(let t of a){let n=t[1],r=t[t.length-2],i=[n],a=new Set([V(n)]);for(let t of i)for(let n=0;n<6;n++){let r=Bt(t,n);!a.has(V(r))&&e.get(r)?.def.kind===`lago`&&(a.add(V(r)),i.push(r))}if(!t.every(e=>d.has(V(e)))||!i.every(e=>d.has(V(e))))continue;let o=Nc(i,l,.06),s=o??Nc(i,l);if(s)for(let e of o?[32,26,20,15]:[18,15,12,10]){let i=s(n,r,e,Math.max(e,o?21:15));if(i){this.ferri.seguir(i),this.lago=a,this.activas.ferris.push(t);return}}}this.ferri.seguir()}tick(e,t){if(t||e-this.ultimo<50)return!1;let n=Math.min(.1,(e-this.ultimo)/1e3);this.ultimo=e;let r=this.colectivo.avanzar(n),i=this.reparto.avanzar(n);return this.ferri.tick(e,!1)||r||i}};function il(e,t,n,r,i){let a=[];if(!n&&!i&&!r.size)return a;for(let o of e.cells.values()){let s=lt(o.def)===`pueblo`;for(let c of A(o)){let l=Bt(o.cell,c);if(e.get(l))continue;let u=V(l),d=M(o,c);if(d===`agua`&&n===`agua`&&t.has(u)&&a.push({cell:o.cell,lado:c,agua:!0,activa:!1}),d!==`camino`)continue;let f=!!((r.get(u)??0)&1<<(c+3)%6);(f||s&&i||n===`camino`&&t.get(u)===0)&&a.push({cell:o.cell,lado:c,agua:!1,activa:f})}}return a}var al=e=>e===`pueblo`||e===`soto`;function ol(e,t,n,r){if(!al(n)||!r.trazado||r.impedida||r.bloqueos)return 0;let i=0;for(let n=0;n<6;n++)al(lt(e.get(Bt(t,n))?.def))&&(i|=1<<n);return i}var sl=new WeakMap,cl=new U(16760403),ll=e=>Math.max(0,Math.min(1,e));function ul(e,n){let r=e.geometry,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=!!r.index,s=n.slice(),c=[],l=e.matrixWorld.elements;for(let r=0;r<i.count;r++){let u=r*3,d=n[u],f=n[u+1],p=n[u+2];if(d>2||Math.abs(d-cl.r)+Math.abs(f-cl.g)+Math.abs(p-cl.b)<1e-4){c.push(u);continue}let m=a.getY(r),h=e.userData.casa&&m<0&&m>-.98?-m:m,g=i.getY(r);if(h<.12||g<-.03)continue;let _=i.getX(r)+l[12],v=i.getZ(r)+l[14],y=t(_*1.18,v*1.18,611)-.5,b;if(o){let e=t(_*5,v*5,994)-.5,n=ll((g-.2)*1.15),r=ll((d/(f+.001)-.95)*3.5)*(1-n),i=ll((h-.27+n*.24)*1.8);b=ll(.73+y*.76+e*.18+n*.21)*i*(1-.79*r),g>.8&&p>.55&&(b*=.26)}else if(!e.userData.casa&&f>d*1.2&&f>p*1.13){let e=r-r%3;b=(.04+.52*ll((g-Math.min(i.getY(e),i.getY(e+1),i.getY(e+2))-.035)*4.2)+.2*h)*(.83+.43*y)}else b=ll((h-.18)*1.85)*(.55+y*.34+a.getX(r)*.16)*(g<.17?.48:1);let x=.87+h*.1+y*.12;s[u]+=(.73*x-d)*b,s[u+1]+=(.84*x-f)*b,s[u+2]+=(.98*x-p)*b}return{base:n,nieve:s,vidrios:c}}function dl(e,t){e.traverse(e=>{if(!(e instanceof P))return;let n=e.geometry,r=n.getAttribute(`color`);if(!(r instanceof At)||!(r.array instanceof Float32Array)||r.itemSize!==3)return;let i=sl.get(n),a=t&&!e.userData.agua&&!n.userData.ribera;if(!i||r.array!==i.base&&r.array!==i.nieve){if(!a||!n.hasAttribute(`normal`)||!n.hasAttribute(`position`))return;i=ul(e,r.array),sl.set(n,i)}let o=a?i.nieve:i.base;if(r.array!==o){for(let e of i.vidrios)o[e]=r.array[e],o[e+1]=r.array[e+1],o[e+2]=r.array[e+2];r.array=o,r.needsUpdate=!0}})}var fl=ze(5289),pl=Array.from({length:120},()=>({x:fl(),y:fl(),fase:fl()*Math.PI*2,velocidad:.74+fl()*.56}));function ml(e,t,n,r){if(n<=0||r<=0)return;let i=Math.min(pl.length,Math.max(30,Math.round(n*r/6500)));e.save();for(let a=0;a<3;a++){e.beginPath(),e.fillStyle=a===0?`rgba(255,255,255,.42)`:a===1?`rgba(255,255,255,.69)`:`rgba(255,255,255,.53)`;for(let o=a;o<i;o+=3){let i=pl[o],s=t*i.velocidad,c=(.65+a*.55)*i.velocidad,l=(i.x*(n+40)+s*(4+a*2)+12*Math.sin(s*.64+i.fase))%(n+40)-20,u=(i.y*(r+10)+s*(14+a*11))%(r+10)-5;e.moveTo(l+c,u),e.arc(l,u,c,0,Math.PI*2)}e.fill()}e.restore()}var hl=new Uint8ClampedArray(4097),gl=new U;for(let e=0;e<hl.length;e++)hl[e]=255*gl.setRGB(e/4096,0,0).convertLinearToSRGB().r;var _l=e=>hl[Math.min(4096,Math.max(0,e*4096|0))],vl=new Float32Array(16384);for(let e=0;e<vl.length;e++){let t=Math.imul(e^7351,2146121005);vl[e]=(Math.imul(t^t>>>15,2221713035)>>>0)/4294967296}function yl(e,t){let n=Math.floor(e),r=Math.floor(t),i=n&127,a=n+1&127,o=(r&127)*128,s=(r+1&127)*128,c=e-n,l=t-r;return(vl[o+i]*(1-c)+vl[o+a]*c)*(1-l)+(vl[s+i]*(1-c)+vl[s+a]*c)*l}var bl={deep:new U(.012,.155,.29),shallow:new U(.014,.425,.491),sky:new U(.64,.86,.85)},xl=class{shadowMap={needsUpdate:!0};domElement;ctx;ratio=1;image;depth=new Float32Array;scratch=new Float32Array;frustum=new s;projection=new C;shadowProjection=new C;viewToShadow=new C;shadows=new Float32Array;shadowSize=0;bias=0;contrast=1;sunDirection=new W;skyDirection=new W;sunColor=new U;sky=new U;ground=new U;shadowLight;origin=new W;ab=new W;ac=new W;rayX=0;rayY=0;offsetX=0;offsetY=0;near=0;far=0;constructor(e){this.domElement=e,this.ctx=e.getContext(`2d`,{alpha:!0})}setPixelRatio(e){this.ratio=e}setSize(e,t){let n=Math.max(1,Math.round(e*this.ratio)),r=Math.max(1,Math.round(t*this.ratio));(this.image?.width!==n||this.image.height!==r)&&(this.domElement.width=n,this.domElement.height=r,this.image=this.ctx.createImageData(n,r),this.depth=new Float32Array(n*r))}render(e,t){let n=this.image;if(!n)return;e.updateMatrixWorld(),t.updateWorldMatrix(!0,!1);let r=[],i;if(this.sky.setHex(0),this.ground.setHex(0),e.traverseVisible(e=>{t.layers.test(e.layers)&&(e instanceof P?r.push(e):e instanceof Te?i=e:e instanceof b&&(this.skyDirection.setFromMatrixPosition(e.matrixWorld).normalize(),this.sky.copy(e.color).multiplyScalar(e.intensity/Math.PI),this.ground.copy(e.groundColor).multiplyScalar(e.intensity/Math.PI)))}),i?(i.target.updateWorldMatrix(!0,!1),this.sunDirection.setFromMatrixPosition(i.matrixWorld).sub(new W().setFromMatrixPosition(i.target.matrixWorld)).normalize(),this.sunColor.copy(i.color).multiplyScalar(i.intensity/Math.PI)):this.sunColor.setHex(0),i?.castShadow&&(this.shadowMap.needsUpdate||this.shadowLight!==i)){let e=i.shadow;e.updateMatrices(i);let t=e.camera;this.shadowProjection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.shadowProjection);let n=this.shadowSize=Math.min(1536,e.mapSize.x);this.shadows.length!==n*n&&(this.shadows=new Float32Array(n*n)),this.shadows.fill(2);let a=(t.right-t.left)/n;this.bias=2*(Math.max(a*.75,e.normalBias)/(t.far-t.near)-e.bias),this.contrast=e.intensity;for(let e of r)e.castShadow&&(!e.frustumCulled||this.frustum.intersectsObject(e))&&this.draw(e,this.shadowProjection,n,n,this.shadows);this.shadowMap.needsUpdate=!1}this.shadowLight=i?.castShadow?i:void 0;let{width:a,height:o,data:s}=n,c=t.projectionMatrix.elements;this.rayX=2/(a*c[0]),this.rayY=-2/(o*c[5]),this.offsetX=(1/a-1+c[8])/c[0],this.offsetY=(1-1/o+c[9])/c[5],this.near=-1/t.near,this.far=-1/t.far,this.viewToShadow.multiplyMatrices(this.shadowProjection,t.matrixWorld),this.projection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projection),s.fill(0),this.depth.fill(0);let l=[];for(let e of r){if(e.frustumCulled&&!this.frustum.intersectsObject(e))continue;let n=e.geometry.boundingSphere?.center,r=(n?this.origin.copy(n):this.origin.set(0,0,0)).applyMatrix4(e.matrixWorld).applyMatrix4(t.matrixWorldInverse).z,i=!Array.isArray(e.material)&&e.material.transparent;l.push({mesh:e,distance:i?t.far+r:-r-t.far})}l.sort((e,t)=>e.mesh.renderOrder-t.mesh.renderOrder||e.distance-t.distance);for(let{mesh:e}of l)this.draw(e,this.projection,a,o,this.depth,s);this.ctx.putImageData(n,0,0)}visibility(e,t,n){let r=this.viewToShadow.elements,i=this.rayX*e+this.offsetX,a=this.rayY*t+this.offsetY,o=this.shadowSize,s=((r[0]*i+r[4]*a-r[8])*n+r[12]+1)*o*.5-.5,c=(1-r[13]-(r[1]*i+r[5]*a-r[9])*n)*o*.5-.5,l=(r[2]*i+r[6]*a-r[10])*n+r[14]-this.bias;if(s<0||c<0||s>=o-1||c>=o-1||l>1||l<-1)return 1;let u=(c|0)*o+(s|0),d=s-(s|0),f=c-(c|0),p=this.shadows,m=(p[u]<l?1-d:0)+(p[u+1]<l?d:0),h=(p[u+o]<l?1-d:0)+(p[u+o+1]<l?d:0);return 1-this.contrast*(m*(1-f)+h*f)}draw(e,t,n,r,i,a){let o=e.geometry,s=e.material;if(Array.isArray(s)||!s.visible||s.opacity<=0)return;let c=s instanceof Rt&&o.getAttribute(`depth`),l=s instanceof B;if(!c&&!l&&!(s instanceof Qt))return;let u=c?s.userData.lake??bl:bl,d=s instanceof Rt?u.shallow:s.color,f=c?s.uniforms.time?.value??s.uniforms.t?.value??0:0,p=e.matrixWorld.elements,m=new C().multiplyMatrices(t,e.matrixWorld).elements,h=o.getAttribute(`position`).array,g=o.getAttribute(`normal`)?.array,_=s.vertexColors?o.getAttribute(`color`)?.array:null,v=h.length/3,y=o.index?.array,b=!!a&&l,x=b&&(s.flatShading||!g),S=b&&this.shadowLight&&e.receiveShadow,w=b&&!x?5:3;this.scratch.length<v*w&&(this.scratch=new Float32Array(v*w));let T=this.scratch,E=new R().getNormalMatrix(e.matrixWorld),D=E.elements,O=this.sunDirection,k=this.skyDirection;for(let e=0,t=0;e<h.length;e+=3,t+=w){let i=h[e],o=h[e+1],s=h[e+2],c=a?m[3]*i+m[7]*o+m[11]*s+m[15]:1;if(c<=0){T[t+2]=0;continue}let l=1/c;if(T[t]=((m[0]*i+m[4]*o+m[8]*s+m[12])*l+1)*n*.5,T[t+1]=(1-(m[1]*i+m[5]*o+m[9]*s+m[13])*l)*r*.5,T[t+2]=a?-l:m[2]*i+m[6]*o+m[10]*s+m[14],!b||x)continue;let u=g[e],d=g[e+1],f=g[e+2],p=D[0]*u+D[3]*d+D[6]*f,_=D[1]*u+D[4]*d+D[7]*f,v=D[2]*u+D[5]*d+D[8]*f,y=1/Math.sqrt(p*p+_*_+v*v||1);T[t+3]=(p*O.x+_*O.y+v*O.z)*y,T[t+4]=(p*k.x+_*k.y+v*k.z)*y}let A=e.matrixWorld.determinant()<0,ee=Math.min(y?y.length:v,o.drawRange.start+o.drawRange.count),j=a?this.near:-1,te=a?this.far:1;for(let e=o.drawRange.start;e<ee;e+=3){let t=y?y[e]:e,o=y?y[e+1]:e+1,l=y?y[e+2]:e+2,m=t*w,g=o*w,v=l*w,C=T[m+2],D=T[g+2],ee=T[v+2];if(a&&(!C||!D||!ee)||Math.max(C,D,ee)<j||Math.min(C,D,ee)>te)continue;let M=T[m],ne=T[g],N=T[v],P=Math.max(0,Math.ceil(Math.min(M,ne,N)-.5)),re=Math.min(n-1,Math.floor(Math.max(M,ne,N)-.5));if(P>re)continue;let ie=T[m+1],F=T[g+1],ae=T[v+1],oe=Math.max(0,Math.ceil(Math.min(ie,F,ae)-.5)),I=Math.min(r-1,Math.floor(Math.max(ie,F,ae)-.5));if(oe>I)continue;let se=(F-ae)*(M-N)+(N-ne)*(ie-ae);if(Math.abs(se)<1e-7)continue;let ce=se>0!==A;if(a&&s.side!==2&&ce!==(s.side===1))continue;let le=ce?-1:1,ue=(F-ae)/se,de=(N-ne)/se,fe=(ae-ie)/se,pe=(M-N)/se,me=t*3,he=o*3,ge=l*3,_e=0,ve=0;if(x){this.origin.fromArray(h,me),this.ab.fromArray(h,he).sub(this.origin),this.ac.fromArray(h,ge).sub(this.origin);let e=this.ab.cross(this.ac).applyNormalMatrix(E);_e=e.dot(O),ve=e.dot(k)}for(let e=oe;e<=I;e++){let r=ue*(P+.5-N)+de*(e+.5-ae),y=fe*(P+.5-N)+pe*(e+.5-ae);for(let w=P;w<=re;w++,r+=ue,y+=fe){let E=1-r-y;if(r<-1e-5||y<-1e-5||E<-1e-5)continue;let O=e*n+w,k=r*C+y*D+E*ee;if(k<j||k>te||(!a||s.depthTest)&&k>=i[O]||((!a||s.depthWrite)&&(i[O]=k),!a))continue;let A=-1/k,M=-r*C*A,ne=-y*D*A,N=1-M-ne,P,re,ie;if(c){let e=M*c.array[t]+ne*c.array[o]+N*c.array[l],n=M*h[me]+ne*h[he]+N*h[ge],r=M*h[me+2]+ne*h[he+2]+N*h[ge+2],i=p[0]*n+p[8]*r+p[12],a=p[2]*n+p[10]*r+p[14],s=yl(i*5+f*.4,a*34+f*.35)*.64+yl(i*9-f*.48,a*49-f*.8)*.36,d=Math.max(0,Math.min(1,(e-.015)/.26)),m=Math.max(0,1-e*28),g=.04+s*.09+m*s*.52+Math.max(0,s-.74)*2.7;P=u.shallow.r*(1-d)+u.deep.r*d+u.sky.r*g,re=u.shallow.g*(1-d)+u.deep.g*d+u.sky.g*g,ie=u.shallow.b*(1-d)+u.deep.b*d+u.sky.b*g}else if(P=d.r,re=d.g,ie=d.b,_&&(P*=M*_[me]+ne*_[he]+N*_[ge],re*=M*_[me+1]+ne*_[he+1]+N*_[ge+1],ie*=M*_[me+2]+ne*_[he+2]+N*_[ge+2]),b){let t=Math.max(0,le*(x?_e:M*T[m+3]+ne*T[g+3]+N*T[v+3]));S&&t>0&&(t*=this.visibility(w,e,A));let n=.5+.5*le*(x?ve:M*T[m+4]+ne*T[g+4]+N*T[v+4]);P*=this.ground.r*(1-n)+this.sky.r*n+this.sunColor.r*t,re*=this.ground.g*(1-n)+this.sky.g*n+this.sunColor.g*t,ie*=this.ground.b*(1-n)+this.sky.b*n+this.sunColor.b*t}let F=O*4,ae=s.opacity;if(ae<1&&a[F+3]){let e=(1-ae)*a[F+3]/255,t=ae+e;a[F]=(_l(P)*ae+a[F]*e)/t,a[F+1]=(_l(re)*ae+a[F+1]*e)/t,a[F+2]=(_l(ie)*ae+a[F+2]*e)/t,a[F+3]=255*t}else a[F]=_l(P),a[F+1]=_l(re),a[F+2]=_l(ie),a[F+3]=255*ae}}}}},Sl=Math.PI*2,Cl=-.35,wl=e=>e-Sl*Math.round(e/Sl),Tl=e=>Math.max(0,Math.min(1,e)),El=(e,t,n)=>e+(t-e)*n,Dl={tarde:{cielo:[`#ffc486`,`#ffe2a9`,`#ffdab3`,`#c3d4c6`,`#77bdc2`,`#458dad`,`#3d6796`],nubarron:`#cd8880`,nube:`#ffceb0`,borde:`#fff0c0`,halo:[`#fff8b6eb`,`#ffdb7f95`,`#ffc67339`,`#ffca8000`],lejos:`#c19796`,roca:[`#58577a`,`#766a87`,`#927e91`,`#ca8e80`,`#efac76`],nieve:[`#aea2bd`,`#d9b6b8`,`#ffd0a8`,`#ffe6bb`,`#fff8df`],bruma:`#ffcf97`,cerros:[`#958695`,`#766e80`,`#405a66`,`#233f4e`],ramas:[`#ba9990`,`#9f866f`,`#798365`,`#516951`],luz:`#ffda88`},dia:{cielo:[`#eaf5e3`,`#dcf5ed`,`#bde7ed`,`#86c9e6`,`#5db1d7`,`#398bbe`,`#2c659b`],nubarron:`#91b0cb`,nube:`#e1eff4`,borde:`#fffff6`,halo:[`#fffffbfa`,`#fffee8a6`,`#efffff47`,`#fbffff00`],lejos:`#9bbbcf`,roca:[`#405e7c`,`#567894`,`#738da1`,`#98a099`,`#b3ad9c`],nieve:[`#98b9d6`,`#bad3ed`,`#d6ecf9`,`#ebf8fe`,`#fffdf4`],bruma:`#d6f1ee`,cerros:[`#7ba2ae`,`#578897`,`#346e76`,`#1c5154`],ramas:[`#a0b6b2`,`#84a69c`,`#709481`,`#477f65`],luz:`#fff6ce`},noche:{cielo:[`#c891a8`,`#a282a9`,`#726e9f`,`#4b568f`,`#30447b`,`#192e5b`,`#0d193b`],nubarron:`#544978`,nube:`#8a83b1`,borde:`#d5bfdf`,halo:[`#fffbe5cc`,`#bfd7ff54`,`#b4cfff22`,`#c9e9ff00`],lejos:`#74759b`,roca:[`#202b4c`,`#2a3860`,`#414a72`,`#555787`,`#756993`],nieve:[`#536494`,`#7181aa`,`#92a3c4`,`#b1c6e9`,`#dcecf8`],bruma:`#a3abd4`,cerros:[`#525880`,`#343f68`,`#1f3156`,`#142341`],ramas:[`#737ba1`,`#596489`,`#394f76`,`#2c3b59`],luz:`#ffc679`}},Ol=class{az;cx;horizonte;fx;fy;radio;cy;sen;cos;constructor(e,t,n,r){e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements,a=e.projectionMatrix.elements;this.az=Math.atan2(-i[8],i[10]),this.sen=-i[9],this.cos=Math.max(1e-4,Math.hypot(i[8],i[10])),this.cx=t*(1-a[8])/2,this.cy=n*(1+a[9])/2+r,this.fx=t*a[0]/2,this.fy=n*a[5]/2,this.horizonte=this.cy+this.fy*this.sen/this.cos,this.radio=Math.atan(Math.max(this.cx,t-this.cx)/this.fx)+.055}punto(e,t){let n=e-this.az,r=Math.cos(n),i=1/Math.max(.012,r*this.cos+t*this.sen);return[this.cx+this.fx*Math.sin(n)*i,this.cy-this.fy*(t*this.cos-r*this.sen)*i]}};function kl(e,t,n){e.beginPath();for(let[t,r]of n)e.lineTo(t,r);e.closePath(),e.fillStyle=t,e.fill()}var Al=[[-760,80],[-610,126],[-565,110],[-540,135],[-512,145],[-493,117],[-461,98],[-440,102],[-412,86],[-392,94],[-361,72],[-343,78],[-328,93],[-319,91],[-293,116],[-287,113],[-278,136],[-266,128],[-251,149],[-245,138],[-237,158],[-230,162],[-225,145],[-219,157],[-215,175],[-210,160],[-204,164],[-199,149],[-195,156],[-189,137],[-180,133],[-171,118],[-164,120],[-154,104],[-136,98],[-126,104],[-115,97],[-96,114],[-78,129],[-70,148],[-62,146],[-59,154],[-46,156],[-40,150],[-34,149],[-27,138],[-15,143],[-9,130],[7,122],[36,94],[84,106],[144,128],[280,79]],jl=[[-745,101],[-571,122],[-460,89],[-401,103],[-356,96],[-310,82],[-289,84],[-272,73],[-254,78],[-217,70],[-192,86],[-178,90],[-164,104],[-152,111],[-130,118],[-115,133],[-103,138],[-89,139],[-74,133],[-56,130],[-43,132],[-33,143],[-19,154],[1,152],[31,143],[58,134],[88,116],[121,122],[221,93]];function Ml(e,t,n){let r=wl(e)*1e3,i=t[t.length-1][0];if(r<t[0][0]||r>i)return n;let a=1;for(;r>t[a][0];)a++;let[o,s]=t[a-1],[c,l]=t[a],u=Tl(Math.min(r-t[0][0],i-r)/85);return El(n,El(s,l,(r-o)/(c-o))/1e3,u)}function Nl(e,t,n,r,i,a){let o=Dl[i],s=e.createLinearGradient(0,t.horizonte,0,t.horizonte-t.fy*.39),c=[0,.12,.23,.375,.51,.72,1];o.cielo.forEach((e,t)=>s.addColorStop(c[t],e)),e.fillStyle=s,e.fillRect(0,0,n,r);let l=i===`noche`;if(l){let n=ze(8757);e.fillStyle=`#fdfff9`;for(let r=0;r<3810;r++){let r=Sl*n(),i=.08+n()*.55,a=n();if(Math.abs(wl(r-t.az))>t.radio)continue;let[o,s]=t.punto(r,i);e.globalAlpha=.2+.72*a;let c=.42+a*a*1.08;e.fillRect(o,s,c,c),a>.978&&(e.globalAlpha=.35,e.fillRect(o-1.6,s+.45,4.5,.57),e.fillRect(o+.45,s-1.6,.57,4.5))}e.globalAlpha=1}let u=i===`tarde`?a===`lacar`?.138:.123:.143,[d,f]=t.punto(Cl,u),p=t.fy*(l?.012:.017);if(Math.abs(wl(Cl-t.az))<t.radio+.28){let i=e.createRadialGradient(d,f,p*.7,d,f,t.fy*.218);o.halo.forEach((e,t)=>i.addColorStop([0,.16,.45,1][t],e)),e.fillStyle=i,e.fillRect(0,0,n,r),e.fillStyle=l?`#fff4cb`:`#ffffea`,e.beginPath(),e.arc(d,f,p,0,Sl),e.fill()}let m=ze(a===`bariloche`?347687:79047),h=[[-.48,.178,.11,.008],[-.394,.184,.084,.004],[-.32,.102,.052,.004],[-.19,.206,.115,.006],[-.125,.21,.079,.005],[-.061,.184,.09,.012],[.013,.19,.078,.006],[-.255,.118,.082,.003]];for(let n=0;n<155;n++){let[r,i,a,s]=h[n]??[m()*Sl,.093+m()*.29,.03+m()*.12,.003+m()**2*.019];if(Math.abs(wl(r-t.az))>t.radio+a||t.punto(r,i-s)[1]<-2*s*t.fy||n>=h.length&&Math.abs(wl(r-Cl))<a+.02&&Math.abs(i-u)<.041)continue;let c=(r,i,a,o,s,c)=>{let u=[],d=[];for(let e=-16;e<=16;e++){let s=e/16,c=(1-s*s)*(.72+.21*Math.sin(n+s*5)+.18*Math.sin(n*2.39+s*13)+.11*Math.sin(n+s*28));u.push(t.punto(r+a*s,i+o*c)),d.push(t.punto(r+a*s,i-o*c*.32))}e.globalAlpha=c*(l?.47:1),kl(e,s,u.concat(d.reverse()))};c(r,i,a,s,o.nubarron,.37),c(r+a*.08,i+s*.35,a*.82,s*.76,o.nube,.79),c(r-a*.08,i-s*.24,a*.84,s*.25,o.borde,.85)}e.globalAlpha=1}function Pl(e,n,r,i){let a=Dl[r],o=i===`lacar`,s=Sl/2400,c=[];for(let e=Math.floor((n.az-n.radio-.09)/s);e<=Math.ceil((n.az+n.radio+.09)/s);e++){let r=e*s,i=wl(r),a=(e,n)=>t(i*e,n,4567)-.5,l=.07+.021*Math.sin(9*r)+.018*Math.cos(23*r)+.009*Math.cos(41*r)+.007*Math.sin(87*r),u=Ml(r,o?jl:Al,l)*.92+(a(115,1)*.009+a(414,5)*.006)*(o?.51:1),d=.023*Math.sin(27*r)+.014*Math.cos(67*r)+.003*a(177,9),f=u*(.61+.11*Math.sin(53*r)+a(90,4)*.13),p=Tl((u-(o?.097:.087)+a(80,9)*.021)*28)*(.12+.47*(a(103,8)+.5)+.41*(a(298,6)+.5)),m=[r+d,f],h=[r,u],g=[r+d*1.73,-.007],_=n.punto(r,.082+.017*Math.sin(31*r)+.006*Math.cos(101*r)+.006*a(155,2));c.push({a:r,t:u,nieve:p,lejos:_,cima:n.punto(...h),linea:h,medio:n.punto(...m),pie:n.punto(...g),ruido:a(330,13)})}for(let[e,t]of[[`medio`,5],[`pie`,10]])for(let n=0;n<c.length;n++){let r=Math.round(c[n].a/s),i=Math.round(r/t)*t-r+n;i>=0&&i<c.length&&(c[n][e]=c[i][e])}for(let e of c)e.linea=[El(e.cima[0],e.medio[0],e.nieve),El(e.cima[1],e.medio[1],e.nieve)];let l=(t,r)=>{let i=n.horizonte+3;kl(e,r,[...t,[t[t.length-1][0],i],[t[0][0],i]])};l(c.map(e=>e.lejos),a.lejos),l(c.map(e=>e.cima),a.roca[1]);let u=(e,t)=>e[Math.round(4*Tl(t))];e.save(),e.lineJoin=`round`,e.lineWidth=.85;for(let t=1;t<c.length;t++){let r=c[t-1],i=c[t];if(Math.abs(r.a-n.az)>n.radio+.038)continue;let o=Math.tanh(18*Math.sin(r.a-Cl)),l=(i.t-r.t)/s,d=(c[Math.min(t+5,c.length-1)].t-c[Math.max(t-6,0)].t)/(s*11),f=.48+o*(.19*Math.tanh(l)+.26*Math.tanh(d))+r.ruido*.55;if(kl(e,u(a.roca,f-.08),[r.cima,i.cima,i.medio,r.medio]),kl(e,u(a.roca,f*.66),[r.medio,i.medio,i.pie,r.pie]),r.linea[1]!==r.cima[1]||i.linea[1]!==i.cima[1]){let t=u(a.nieve,f);if(kl(e,t,[r.cima,i.cima,i.linea,r.linea]),e.strokeStyle=t,e.stroke(),r.ruido>.09){let t=[El(r.cima[0],r.medio[0],.87),El(r.cima[1],r.medio[1],.87)];kl(e,u(a.nieve,f-.15),[r.linea,i.linea,t])}}}e.restore();for(let t of c){if(t.t<.074||Math.abs(t.a-n.az)>n.radio+.024)continue;let r=n.fy*s,i=t.ruido>0?1:-1;for(let n=0;n<3;n++){let o=Tl(.23+.29*n+t.ruido*.37),s=El(t.cima[0],t.medio[0],o),c=El(t.cima[1],t.medio[1],o),l=El(t.cima[0],t.medio[0],o+.23),u=El(t.cima[1],t.medio[1],o+.21);e.globalAlpha=.5,kl(e,t.nieve>o&&t.ruido>-.19?a.nieve[4]:a.roca[0],[[s,c],[s+r*.67*i,c+r*.64],[l,u]]),t.ruido>.12&&(e.globalAlpha=.38,kl(e,a.nieve[3],[[s,c+r*.5],[l+r*.43,u],[l+r*1.2,u+r*2.1]]))}}e.globalAlpha=1;let d=e.createLinearGradient(0,n.horizonte,0,n.horizonte-.162*n.fy);d.addColorStop(0,a.bruma+`eb`),d.addColorStop(.52,a.bruma+`4a`),d.addColorStop(1,a.bruma+`00`),e.fillStyle=d,e.fillRect(0,0,n.cx*2+n.fx,n.horizonte+2)}var Fl=[[[-680,133],[-499,156],[-420,131],[-383,124],[-332,101],[-282,95],[-227,63],[-177,76],[-139,72],[-89,84],[25,119],[99,169],[322,79]],[[-591,125],[-465,149],[-415,123],[-355,90],[-320,87],[-276,56],[-232,52],[-187,35],[-114,42],[-43,73],[4,111],[56,123],[190,66]],[[-620,196],[-461,156],[-392,103],[-339,85],[-301,52],[-263,38],[-210,21],[-137,25],[-76,43],[-41,59],[22,95],[116,127],[256,51]],[[-691,93],[-520,171],[-435,111],[-398,87],[-385,66],[-345,45],[-324,32],[-280,12],[-208,8],[-120,11],[-59,25],[-35,46],[30,78],[180,83]]],Il=[[-627,69],[-506,94],[-436,89],[-369,55],[-322,58],[-285,71],[-259,75],[-223,72],[-169,54],[-121,38],[-62,33],[10,50],[121,72]];function Ll(e,t,n){if(Math.abs(wl(-.282-t.az))>t.radio+.08)return;let r=Dl[n],i=r.cerros[2],a=e=>t.punto(El(-.26,-.378,e),.079-.037*e-.0017*Math.sin(e*3*Math.PI)),o=t.fy*.0031;e.save(),e.globalAlpha=.79,e.strokeStyle=i,e.lineWidth=Math.max(.54,.17*o),e.beginPath();for(let t=0;t<=32;t++)e.lineTo(...a(t/32));e.stroke();let[s,c]=a(0);e.fillStyle=i,e.fillRect(s-o*1.57,c-o*.57,o*3.14,o*1.97),e.fillStyle=r.luz,e.fillRect(s-o*1.44,c-o*.28,o*2.88,o*.42),kl(e,i,[[s-o*2,c-o*.52],[s,c-o*1.32],[s+o*2,c-o*.52]]);for(let t of[.12,.31,.49,.74,.91]){let[s,c]=a(t);e.fillStyle=i,e.fillRect(s-.08*o,c,.16*o,.81*o),e.fillStyle=n===`noche`?r.luz:`#a34139`,e.fillRect(s-.65*o,c+.64*o,o*1.3,o*1.15),e.fillStyle=n===`noche`?i:`#ffe7b8`,e.fillRect(s-.47*o,c+.77*o,o*.94,o*.38)}e.restore()}function Rl(e,t,n,r){if(r===`noche`)return;let i=n===`lacar`,a=i?-.231:-.14;if(!(Math.abs(wl(a-t.az))>t.radio+.06)){e.fillStyle=Dl[r].cerros[3],e.globalAlpha=.81;for(let[n,r,o]of[[0,0,1],[.016,.008,.76],[.025,.0015,.45],[-.017,.003,.52]].slice(0,i?4:2)){let[s,c]=t.punto(a+n,(i?.125:.154)+r),l=t.fy*.0057*o;e.beginPath(),e.moveTo(s-l,c-.39*l),e.quadraticCurveTo(s-.33*l,c-.44*l,s,c-.07*l),e.quadraticCurveTo(s+.42*l,c-.61*l,s+l,c-.36*l),e.quadraticCurveTo(s+.34*l,c-.34*l,s,c+.19*l),e.quadraticCurveTo(s-.53*l,c-.29*l,s-l,c-.39*l),e.fill()}e.globalAlpha=1}}function zl(e,n,r,i){let a=Dl[r],o=i===`lacar`;for(let i=0;i<4;i++){let s=Sl/(i<2?960:2700),c=[],l=[],u=i*37+193;for(let e=Math.floor((n.az-n.radio)/s);e<=Math.ceil((n.az+n.radio)/s);e++){let r=e*s,a=wl(r),d=(e,n)=>t(a*e,n,u),f=(.69+.19*Math.sin(15*r+4*i)+.14*Math.cos(42*r+i*2)+.067*Math.cos(97*r))*[.096,.068,.044,.024][i],p=(o?Ml(r,Fl[i],f):i===1?Ml(r,Il,f):f)+.009*(d(81,2)-.5)+.004*(d(246,8)-.5),m=i<2?0:(3e-4+.005*d(912,1)**1.6)*(i===2?.7:1.32),h=n.punto(r,p);c.push(h),m&&c.push(n.punto(r+.54*s,p+m)),l.push({a:r,h:p,punto:h,luz:d(40,3),t:d(290,7)})}let d=n.horizonte+3;kl(e,(o&&r!==`noche`?r===`dia`?[`#739baa`,`#578784`,`#306c62`,`#124646`]:[`#99848e`,`#737275`,`#36595c`,`#233e42`]:a.cerros)[i],[...c,[c[c.length-1][0],d],[c[0][0],d]]);let f=[];e.beginPath();for(let r=1;r<l.length;r++){let a=l[r],o=l[r-1];if(a.luz<.25)continue;let s=.011*Math.cos(44*a.a+u),c=n.punto(a.a+s,a.h*(.31+a.t*.49));if(e.moveTo(...o.punto),e.lineTo(...a.punto),e.lineTo(...c),e.closePath(),i>0&&a.t>.25)for(let r=1;r<5;r++){let o=t(wl(a.a)*815,r,u),[c,l]=n.punto(a.a+s*o,a.h*(.97-.64*o)),d=n.fy*(57e-5+.0015*o);e.moveTo(c-d,l+d),e.lineTo(c,l-d*2.4),e.lineTo(c+d,l+d),e.closePath(),i===3&&r===1&&a.t>.66&&a.luz>.61&&f.push([c,l])}}e.globalAlpha=i>1?.25:.17,e.fillStyle=a.ramas[i],e.fill(),e.fillStyle=a.luz,e.globalAlpha=r===`noche`?.96:.38;let p=n.fy*.0019;for(let[t,n]of f)e.fillRect(t,n,p*.75,p*.47),e.fillRect(t+p*1.4,n+p*.15,p*.47,p*.32);if(e.globalAlpha=1,i<3){let t=e.createLinearGradient(0,n.horizonte,0,n.horizonte-.12*n.fy);t.addColorStop(0,a.bruma+(o?`93`:`60`)),t.addColorStop(1,a.bruma+`00`),e.fillStyle=t,e.fillRect(0,0,n.cx*2+n.fx,d)}if(i===1&&!o&&Ll(e,n,r),i===1&&Math.abs(wl(Cl-n.az))<n.radio+.12){let[t,i]=n.punto(Cl,.09),o=n.fy*.16,s=e.createRadialGradient(t,i,0,t,i,o);s.addColorStop(0,a.bruma+(r===`tarde`?`ad`:`50`)),s.addColorStop(1,a.bruma+`00`),e.fillStyle=s,e.fillRect(t-o,i-o,2*o,2*o)}}}var Bl=class{cache;key=``;draw(e,t,n,r,i,a=`bariloche`,o=0){let s=new Ol(t,n,r,o);if(e.fillStyle=Dl[i].cerros[3],e.fillRect(0,Math.max(0,s.horizonte),n+1,r+1),s.horizonte<=0)return;let c=Math.min(2.5,e.getTransform().a),l=Math.min(r,s.horizonte+2),u=[n,r,c,s.az,s.cx,s.fx,s.fy,s.horizonte,s.cy].map(e=>e.toFixed(6)).join(`/`)+i+a,d=this.cache??=document.createElement(`canvas`);if(this.key!==u){let e=Math.ceil(n*c),t=Math.max(1,Math.ceil(Math.min(r,Math.max(r*.46,s.horizonte+2))*c));d.width!==e&&(d.width=e),d.height!==t&&(d.height=t);let o=d.getContext(`2d`,{alpha:!1});o.setTransform(c,0,0,c,0,0),o.save(),o.beginPath(),o.rect(0,0,n+1,l+1),o.clip(),Nl(o,s,n+1,l+1,i,a),Pl(o,s,i,a),zl(o,s,i,a),Rl(o,s,a,i),o.restore(),this.key=u}e.drawImage(d,0,0,d.width,l*c,0,0,d.width/c,l)}},Vl=2*Math.PI,Hl=()=>document.createElement(`canvas`);function Ul(e,t,n){let r=Hl(),i=ze(553);r.width=r.height=174;let a=r.getContext(`2d`),o=a.createImageData(174,174);for(let e=0;e<o.data.length;e+=4){let t=i()+i()-1;o.data[e]=o.data[e+1]=o.data[e+2]=t<0?44:255,o.data[e+3]=Math.abs(t)*24}a.putImageData(o,0,0);for(let e=0;e<148;e++)a.fillStyle=e%2?`#4329120f`:`#fffcea24`,a.fillRect(i()*174,i()*174,i()**2*4+.35,i()+.3);e.fillStyle=e.createPattern(r,`repeat`),e.fillRect(0,0,t,n)}function Wl(e,t,n,r){let i=Math.max(5,Math.min(t,n)/96),a=Math.ceil(t/i)+1,o=Math.ceil(n/i)+1,s=new Float32Array(a*o);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=t/36,r=e/36;s[e*a+t]=19*he(n+.45*he(n*1.9,r*1.9,11),r+.48*he(n*1.9,r*1.9,17),132,4)}e.save();let c=Math.min(t,n),l=e.createRadialGradient(t*.5,n*.46,c*.12,t*.5,n*.46,c*.66);l.addColorStop(0,r+`00`),l.addColorStop(.58,r+`1a`),l.addColorStop(1,r+`4d`),e.lineCap=`round`,e.strokeStyle=l;for(let t=1;t<19;t++){e.beginPath(),e.lineWidth=t%4==0?1.15:.65;for(let n=0;n<o-1;n++)for(let r=0;r<a-1;r++){let o=n*a+r,c=s[o],l=s[o+1],u=s[o+a+1],d=s[o+a];if(Math.min(c,l,u,d)>=t||Math.max(c,l,u,d)<t)continue;let f=!1,p=(t,a)=>{let o=(r+t)*i,s=(n+a)*i;f?e.lineTo(o,s):e.moveTo(o,s),f=!f};c<t!=l<t&&p((t-c)/(l-c),0),l<t!=u<t&&p(1,(t-l)/(u-l)),u<t!=d<t&&p((t-d)/(u-d),1),d<t!=c<t&&p(0,(t-c)/(d-c))}e.stroke()}e.restore()}function Gl(e,t,n,r,i){let a=r===`noche`,o=i===`lacar`,s=a?[`#47485a`,`#353a46`,`#282f36`,`#191f22`]:o?[`#fff0ca`,`#edd7ad`,`#dabc91`,`#c09c74`]:r===`dia`?[`#f5f2d8`,`#dce2c6`,`#b6c7a9`,`#92ab8e`]:[`#fff1ca`,`#e7dfb6`,`#c1c5a0`,`#98a27e`],c=a?`#aea782`:o?`#93632e`:`#65784f`,l=e.createLinearGradient(0,0,t*.34,n);l.addColorStop(0,s[2]),l.addColorStop(1,s[3]),e.fillStyle=l,e.fillRect(0,0,t,n),e.save(),e.scale(t,n);let u=e.createRadialGradient(.36,.35,.03,.47,.45,.63);u.addColorStop(0,s[0]),u.addColorStop(.45,s[1]+`e6`),u.addColorStop(1,s[1]+`00`),e.fillStyle=u,e.fillRect(0,0,1,1),e.restore(),Wl(e,t,n,c),Ul(e,t,n)}function Kl(e,t,n){let r=e.width=2048,i=e.height=384,a=e.getContext(`2d`),o=ze(1224),s=t===`noche`?[`#253047`,`#293a46`,`#414754`,`#434754`,`#c0b78f`]:n===`lacar`?[`#413934`,`#814b30`,`#c28743`,`#f9c27d`,`#ffe48d`]:t===`dia`?[`#244533`,`#548049`,`#a4b952`,`#d8d889`,`#ffefb3`]:[`#294439`,`#566b38`,`#b2ad54`,`#e7ce7c`,`#ffe497`];for(let e=0;e<3;e++){let t=t=>{let n=t/r*Vl;return 60+e*35+10*Math.sin(n*3+e*3)+8*Math.cos(n*6+e*2)+Math.sin(n*14+11*e)*5};a.beginPath(),a.moveTo(0,i);for(let e=0;e<=r;e+=4)a.lineTo(e,t(e));a.lineTo(r,i);let n=a.createLinearGradient(0,58+35*e,0,104+54*e);if(n.addColorStop(0,s[e]),n.addColorStop(1,s[e+1]),a.fillStyle=n,a.fill(),e!==2)for(let n=-2;n<r+3;n+=2+o()*5){let r=t(n)+7+9*o(),i=(12+o()**2*27)*(1+e*.4),c=i*(.12+o()*.13),l=o()>.83;a.fillStyle=l?s[1]:s[0],a.beginPath(),a.moveTo(n,r-i),a.lineTo(n-c*.66,r-i*.41),a.lineTo(n-c*.44,r-i*.46),a.lineTo(n-c,r),a.lineTo(n+c,r),a.lineTo(n+c*.42,r-i*.43),a.lineTo(n+c*.71,r-i*.35),a.fill(),a.fillStyle=l?s[2]:s[1],a.beginPath(),a.moveTo(n-c,r),a.lineTo(n-c*.45,r-i*.46),a.lineTo(n-c*.64,r-i*.41),a.lineTo(n,r-i),a.lineTo(n-c*.22,r-i*.34),a.lineTo(n-c*.02,r-i*.42),a.fill()}}for(let e=0;e<5900;e++){let e=o()*r,t=120+o()**1.5*211;a.fillStyle=o()>.44?s[4]+`80`:s[2]+`83`,a.fillRect(e,t,1+o()*6,.5+o()*1.5)}let c=a.createLinearGradient(0,88,0,i);c.addColorStop(0,`#000`),c.addColorStop(.51,`#0006`),c.addColorStop(1,`#0000`),a.globalCompositeOperation=`destination-in`,a.fillStyle=c,a.fillRect(0,0,r,i),a.globalCompositeOperation=`source-over`}function ql(e,t,n,r){if(!n.length)return;e.save(),e.beginPath();for(let r of n){let n=Vn(r,-.41),i=[];for(let e=0;e<6;e++){let r=(e+.5)*Vl/6,a=n.clone();a.x+=Math.cos(r)*2,a.z+=Math.sin(r)*2,i.push(t.project(a))}if(!i.some(e=>!e.visible)){e.moveTo(i[0].x,i[0].y);for(let t of i)e.lineTo(t.x,t.y);e.closePath()}}e.lineJoin=`round`,e.fillStyle=r?`#0b0c169f`:`#44311e48`,e.fill();let i=Fr(t.focal/t.distance,8,60);for(let[t,n]of[.14,.34,.62,1.02].entries())e.strokeStyle=(r?`#06070c`:`#39270d`)+[`20`,`17`,`0e`,`08`][t],e.lineWidth=n*i,e.stroke();e.restore()}var Jl=class{ctx;sky=new Bl;paper=Hl();hills=Hl();palette=``;zona=`bariloche`;width=1;height=1;dirty=!1;constructor(e){this.ctx=e.getContext(`2d`)}resize(e,t){this.width=e,this.height=t;let n=Math.min(devicePixelRatio||1,2,Math.sqrt(19e5/(e*t)));for(let r of[this.ctx.canvas,this.paper])r.width=Math.ceil(e*n),r.height=Math.ceil(t*n),r.getContext(`2d`).setTransform(n,0,0,n,0,0);this.palette=``}compose(e,t,n=[],r=!1){let i=this.width,a=this.height,o=this.ctx;this.palette!==t+this.zona&&(Gl(this.paper.getContext(`2d`),i,a,t,this.zona),this.hills.width=1,this.palette=t+this.zona),o.drawImage(this.paper,0,0,i,a);let s=e.horizon;if(s>0){this.hills.width===1&&Kl(this.hills,t,this.zona),o.save(),o.beginPath(),o.rect(0,0,i,s+2),o.clip(),this.sky.draw(o,e.cam,i,a,t,this.zona),o.restore();let n=e.focal*Vl/(this.hills.width*5),r=i*(1-e.cam.projectionMatrix.elements[8])*.5,c=this.hills.width*n,l=r+e.yaw*e.focal,u=l-Math.ceil(l/c)*c,d=s-85*n;o.globalAlpha=Fr(s/(a*.1),0,1);for(let e=u;e<i;e+=c)o.drawImage(this.hills,e,d,c+.3,this.hills.height*n);o.globalAlpha=1}r&&(o.save(),o.fillStyle=t===`noche`?`#90bee91c`:`#dff4ff7a`,o.fillRect(0,0,i,a),o.restore()),ql(o,e,n,t===`noche`),this.dirty=!0}draw(e,t){let n=this.dirty;return this.dirty=!1,n}},Yl=Math.PI*2,Xl=e=>Math.max(0,Math.min(1,e)),Zl=e=>on(e.q,e.r,2);function Ql(e){let t=[...e.cells.values()].map(e=>{let[t,n]=Zl(e.cell);return{x:t,z:n,monte:e.def.kind===`monte`}}),n=-1/0,r={yaw:0,x:0,z:0,ancho:0,fondo:0};for(let e=0;e<24;e++){let i=.17+e*Yl/24,a=Math.cos(i),o=Math.sin(i),s=t.map(e=>a*e.x-o*e.z),c=t.map(e=>o*e.x+a*e.z),l=Math.max(...s)-Math.min(...s)+4,u=Math.max(...c)-Math.min(...c)+4,d=(Math.max(...s)+Math.min(...s))/2,f=(Math.max(...c)+Math.min(...c))/2,p=c.filter((e,n)=>t[n].monte),m=p.reduce((e,t)=>e+(f-t)/u,0)/(p.length||1)*.85-Math.abs(Math.log(l/u/1.47));m<=n||(n=m,r={yaw:i,x:a*d+o*f,z:-o*d+a*f,ancho:l,fondo:u})}return r}function $l(e,t,n,r){let{yaw:i,x:a,z:o,ancho:s,fondo:c}=Ql(t),l=Math.max(.57,Math.min(.8,s/c*.5)),u=Math.max(s,c)*1.9,d=new Lt(24,n/r,.1,u*6);d.position.set(a+u*Math.cos(l)*Math.sin(i),.4+u*Math.sin(l),o+u*Math.cos(l)*Math.cos(i)),d.lookAt(a,.4,o),d.updateMatrixWorld(),e.updateMatrixWorld();let f=new C().multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),p=new C,m=new W,h=1/0,g=-1/0,_=1/0,v=-1/0;if(e.traverseVisible(e=>{if(!(e instanceof P))return;let t=e.geometry.getAttribute(`position`);p.multiplyMatrices(f,e.matrixWorld);for(let e=0;e<t.count;e++)m.fromBufferAttribute(t,e).applyMatrix4(p),h=Math.min(h,m.x),g=Math.max(g,m.x),_=Math.min(_,m.y),v=Math.max(v,m.y)}),h<g&&_<v){d.zoom=Math.min(1.64/(g-h),1.17/(v-_));let e=(h+g)*d.zoom*.25,t=(_+v)*d.zoom*.25;d.setViewOffset(n,r,e*n,(-.105-t)*r,n,r)}return d}var eu=e=>e.position.y/e.zoom>112;function tu(e,t){if(eu(t)){let t=new Map;for(let{cell:n}of e.cells.values())for(let r of ru){let i=Bt(n,r);e.get(i)||t.set(_t(i.q,i.r),i)}return[...t.values()]}let n=[],r=[];for(let e of[-1,1])for(let i of[-1,1]){let a=new W(e,i,.5).unproject(t).sub(t.position),o=a.multiplyScalar((-1-t.position.y)/a.y).add(t.position),s=-o.z/3;n.push(s),r.push(o.x/(2*Math.sqrt(3))-s/2)}let i=[],a=new W;for(let o=Math.floor(Math.min(...n))-1;o<=Math.ceil(Math.max(...n))+1;o++)for(let n=Math.floor(Math.min(...r))-1;n<=Math.ceil(Math.max(...r))+1;n++){if(e.cells.has(_t(n,o)))continue;let[r,s]=on(n,o,2);a.set(r,0,s).project(t),Math.abs(a.x)<1.35&&Math.abs(a.y)<1.5&&i.push({q:n,r:o})}return i}var nu=-.47,ru=[0,1,2,3,4,5];function iu(e,n,r,i,a,o,s){let[c,l]=cr(r),u=a===`agua`,d=i.def.kind===`lago`,f=u&&!d?Kn(i):void 0,p=o?11848639:9164476,m=o?9874864:8422485,h=u?d?.25:Bn(e,n,0):ar,g=u?1.38:1.06,_=t(e+c,n+l,912)*Yl,v=(t,r,i)=>[e+c*(qn-t)+l*r,i,n+l*(qn-t)-c*r],y=e=>{let t=e*g,n=Xl(e/(u?.43:.97)),r=n*n*(3-2*n),i=Math.sin(Math.PI*e)**2*Math.sin(_+4*e)*(u?.075:.052),a=Math.sqrt(Math.max(0,1-((e-.59)/.41)**2)),o=(.33+.04*Math.sin(_+11*e))*a,s=.98*(1-t/qn)-Math.abs(i),c=Math.max(h*(1-r*.27)*Xl(2-2*e),o),l=u?Math.min(c,s-.027):h*(1-.16*e);return{ancho:l,perfil:(e,n=0)=>{let a=v(t,i+e,0),o=f&&r<1?Xn(f,a[0],a[2]).h+.012:d?sr:.045;return a[1]=o+r*(-.44399999999999995-o)+n,a},borde:e=>v(t,i+e*Math.min(s,l+.1+.31*(1-r)),-.482)}},b=y(0);for(let e=1;e<=16;e++){let t=y(e/16),n=(e,n,r,i=r)=>s(r,b.perfil(e*b.ancho),b.perfil(n*b.ancho),t.perfil(n*t.ancho),t.perfil(e*t.ancho),i);for(let e of[-1,1]){let n=b.borde(e),r=t.borde(e),i=b.perfil(e*b.ancho),a=t.perfil(e*t.ancho),o=u?13085820:9989702;e<0?s(m,n,i,a,r,o):s(o,i,n,r,a,m)}if(u){let r=e<4?d?1212065:1080496:e<7?2200225:o?7380136:2457477;if(n(-1,-.42,p,r),n(-.42,.42,r),n(.42,1,r,p),(e===5||e===10)&&s(13037284,b.perfil(-.13,.007),b.perfil(.08,.007),t.perfil(.13,.007)),e>7&&e<13){let n=b.ancho*(_<Math.PI?-1:1),r=.068+.12*Math.abs(Math.sin(e*2.3+_));s(o?13219220:9864502,b.perfil(n-.028),b.perfil(n+.028),t.perfil(n+.04,r))}}else{n(-1,-.8,Wn);for(let[t,r,i]of Un)n(t,r,i??(e<4?er[0]:15054710));n(.8,1,Wn)}b=t}if(u)return;let x=(e,t,n,r,i)=>{let a=(t,r)=>v(g+(t<2?-.023:.023),e+(t===1||t===2?n:-n),nu+r);for(let e=0;e<4;e++){let n=(e+1)%4;s(i,a(e,t),a(n,t),a(n,r),a(e,r))}s(13868903,a(0,r),a(1,r),a(2,r),a(3,r))};for(let e of[-1,1])x(e*.189,-.02,.031,.345,6636590);for(let e of[.097,.223])x(0,e,.16,e+.047,10117174);let S=(e,t)=>v(g-.025,e,nu+t);s(13536337,S(-.16,.097),S(.16,.223),S(.16,.264),S(-.16,.138))}function au(e,n,r,i){let a=ze(391);function o(n,r){let i=n+(a()-.5)*.55,o=r+(a()-.5)*.55,s=new W(2.3*i/60-1.15,1.15-2.3*o/40,.5).unproject(e).sub(e.position),c=s.multiplyScalar((nu-e.position.y)/s.y).add(e.position);return[c.x,-.5499999999999999-t(n/6,r/6,381)*1.25,c.z]}let s=new U,c=Array.from({length:61},(e,t)=>o(t,0));for(let e=1;e<=40;e++){let l=Array.from({length:61},(t,n)=>o(n,e));for(let o=0;o<60;o++){let u=.72*t(o/6,e/6,517)+.28*t(o/2,e/2,82);i(s.copy(n).lerp(r,u).multiplyScalar(.84).getHex(),c[o],l[o],l[o+1]),i(s.multiplyScalar(.96+.08*a()).getHex(),c[o],l[o+1],c[o+1])}c=l}}function ou(e,n,r,i){let a=new U(i?11255236:r===`lacar`?11707238:10990451),o=new U(i?7903145:r===`lacar`?6846032:5404247),s=[],c=[],l=new U,u=(e,t)=>{s.push(...e),c.push(l.r*t,l.g*t,l.b*t)},d=(e,t,n,r,i,a=e)=>{for(let o of i?[t,n,r,t,r,i]:[t,n,r])l.setHex(o===n||o===r?a:e),u(o,1)},f=eu(n);f&&au(n,a,o,d);let p=f?[]:[...e.cells.values()].map(e=>Zl(e.cell)),m=(e,t)=>{if(f)return 0;let n=64;for(let[r,i]of p)n=Math.min(n,(e-r)**2+(t-i)**2);return Xl((Math.sqrt(n)-2)/6)};function h(e,n){let r=t(e*.11,n*.11,381);return nu+m(e,n)*(r*r*2.1+t(e*.36,n*.36,438)*.37)}let g=tu(e,n),_=Math.min(1,320/g.length);for(let n of g){let[s,c]=Zl(n),f=ru.map(t=>e.get(Bt(n,t))),p=new Set;for(let[e,t]of f.entries()){if(!t||!w(Ee(t)))continue;let n=M(t,(e+3)%6);n&&(iu(s,c,e,t,n,i,d),p.add((e+5)%6))}let g=p.size?nu:h(s,c),v=ze(Math.imul(n.q+377,56341)^Math.imul(n.r,19773)),y=f.some(e=>e?.def.kind===`lago`),b=t(s*.135,c*.135,517),x=y?.08:Xl((b-.28)*2.2);l.copy(a).lerp(o,y?.15:b);let S=Array.from({length:6},(e,t)=>{let[n,r]=or(t);return[s+n,h(s+n,c+r),c+r]}),C=.84+.16*v();for(let e=0;e<6;e++){let t=S[e],n=S[(e+1)%6];u([s,g,c],C);for(let e of[t,n])u(e,C*(.74+.19*m(e[0],e[2])))}let T=Math.round(x*(6+9*v())*_);for(let e=0;e<T;e++){let e=Math.floor(v()*6);if(p.has(e))continue;let t=S[e],n=S[(e+1)%6],o=.88*Math.sqrt(v()),d=v(),f=(e,r)=>r+o*(t[e]*d+n[e]*(1-d)-r),h=f(0,s),_=f(1,g)-.03,y=f(2,c),b=v()<.64,x=(.54+.96*v())*(.45+.55*m(h,y)),C=x*(b?.23:.37);l.setHex(b?3235404:r===`lacar`?10904381:5535821),i&&l.lerp(a,.42);let w=v()*Yl;if(b)for(let e=0;e<2;e++){let t=[h+C*.13,_+x*(.72+.28*e),y],n=t=>{let n=w+t*Yl/5,r=C*(1-.24*e);return[h+r*Math.cos(n),_+x*(.02+e*.34),y-r*Math.sin(n)]};for(let e=0;e<5;e++)u(n(e),.62),u(n(e+1),.62),u(t,1.48)}else{let e=[h+C*.24,_+x*.95,y],t=[h,_,y],n=e=>{let t=w+e*Yl/5;return[h+C*Math.cos(t),_+x*.48,y-C*Math.sin(t)]};for(let r=0;r<5;r++){let i=n(r),a=n(r+1);u(i,.81),u(a,.81),u(e,1.23),u(a,.81),u(i,.81),u(t,.32)}}}}let v=new pn;v.setAttribute(`position`,new de(s,3)),v.setAttribute(`color`,new de(c,3)),v.computeVertexNormals();let y=new P(v,new B({vertexColors:!0,side:2}));return y.receiveShadow=y.castShadow=!0,y}function su(e,t,n,r,i,a=[],o=!1,s,c=0){let l=1200,u=()=>document.createElement(`canvas`),d=u(),f=u(),p=u(),m=new Zn;m.setCells(a),m.home(),m.resize(l,782),m.update();let h=new Jl(d);h.zona=t,h.resize(l,782);let g=new xl(f);if(g.setSize(l,782),s?.cells.size){let r=$l(e,s,l,782),i=ou(s,r,t,o);e.add(i);try{g.render(e,r)}finally{i.removeFromParent(),i.material.dispose(),i.geometry.dispose()}let a=f.getContext(`2d`);a.save();let c=a.createLinearGradient(0,203,0,267);c.addColorStop(0,n===`noche`?`#34394e`:n===`dia`?`#9eae99`:`#d0b99b`),c.addColorStop(1,`transparent`),a.fillStyle=c,a.fillRect(0,0,l,782);let u=a.createLinearGradient(0,189,0,242);u.addColorStop(0,`#0000`),u.addColorStop(1,`#000`),a.globalCompositeOperation=`destination-in`,a.fillStyle=u,a.fillRect(0,0,l,782),a.globalCompositeOperation=`source-atop`,a.scale(1,.64);let d=a.createRadialGradient(l/2,718,417,l/2,718,790);d.addColorStop(0,`transparent`),d.addColorStop(1,`#1235367a`),a.fillStyle=d,a.fillRect(0,0,l,782/.64),a.restore()}else g.render(e,m.cam);h.compose(m,n,s?[]:a,o),h.draw(0,!1),p.width=1256,p.height=957;let _=p.getContext(`2d`);_.fillStyle=`#fff2d6`,_.fillRect(0,0,p.width,p.height),_.drawImage(d,28,28,l,782),_.drawImage(f,28,28,l,782),_.fillStyle=`#153b40`,_.font=`600 69px Caslon, Georgia, serif`,_.fillText(r,48,886,855),_.font=`600 24px DM, sans-serif`,_.fillText(i.toUpperCase(),51,928,855),_.translate(1100,810),_.rotate(-.19),_.fillStyle=`#fff2d6`,_.beginPath(),_.arc(0,0,107,0,Math.PI*2),_.fill(),_.strokeStyle=_.fillStyle=`#a94d34`,_.lineWidth=5;for(let e of[96,87])_.beginPath(),_.arc(0,0,e,0,Math.PI*2),_.stroke(),_.lineWidth=2;_.lineJoin=`round`,_.lineWidth=4,_.beginPath(),_.moveTo(-67,8);for(let[e,t]of[[-26,-44],[2,-7],[26,-33],[64,8],[-67,8]])_.lineTo(e,t);_.stroke(),_.beginPath(),_.arc(7,-47,9,0,Math.PI*2),_.fill(),_.textAlign=`center`,_.font=`800 21px DM, sans-serif`,_.fillText(`PARAJES`,0,38,148),_.lineWidth=2;for(let e=0;e<3;e++){_.beginPath();for(let t=0;t<10;t++){let n=t*Math.PI/5,r=t%2==0?10:4.5;_.lineTo((e-1)*27+r*Math.sin(n),56-r*Math.cos(n))}_.closePath(),e<c&&_.fill(),_.stroke()}return p.toDataURL(`image/jpeg`,.96)}var cu=e=>Fr(e,0,1),lu=e=>e*e*(3-2*e);function uu(e,t,n=!1){let r=cu(t/235),i=(1-r)**3;return n?(e.position.y=.52*i,r<1):(e.position.y=.54-.35*i+.065*Math.sin(r*Math.PI),e.rotation.z=.052*i,e.rotation.x=-.065*i,e.scale.setScalar(.958-.12*i),r<1)}var du=class{partes=[];bosque;inicio=0;altura=0;gesto=`colocar`;brisa(e,t){this.partes.length||(this.iniciar([e],t,`brisa`),this.bosque||this.terminar())}iniciar(e,t,n,r=.54){this.terminar(),this.inicio=t,this.altura=r,this.gesto=n,this.partes=e.map(e=>({obj:e,y:e.position.y}));for(let t of e)t.traverse(e=>{if(!(e instanceof P))return;let t=e.geometry.userData.arboles;if(!t?.length)return;let n=e.geometry.getAttribute(`position`);this.bosque={arboles:t,pos:n,base:n.array.slice()}})}terminar(){for(let{obj:e,y:t}of this.partes)e.position.y=t;if(this.bosque){let{pos:e,base:t}=this.bosque;e.array.set(t),e.needsUpdate=!0}this.partes=[],this.bosque=void 0}tick(e){if(!this.partes.length)return!1;let t=Math.max(0,e-this.inicio);if(t>=(this.bosque?860:395))return this.terminar(),!0;let n=this.gesto===`confirmar`,r=cu(t/(n?92:175)),i=Math.max(0,t-(n?92:175)),a=Math.exp(-i/66),o=this.gesto===`brisa`?0:n?-.112*lu(r)*Math.cos(i*.038)*a:this.altura*(1-r*r)+.086*Math.sin(i*.036)*a;for(let{obj:e,y:t}of this.partes)e.position.y=t+o;if(this.bosque){let{pos:e,base:r,arboles:i}=this.bosque;for(let{inicio:a,fin:o,x:s,y:c,z:l}of i){let i=Math.max(0,t-44*(s+1.9)-24*(l+1.9)),u=cu(i/375),d=this.gesto===`colocar`?.45+.55*lu(u)+.13*Math.sin(u*Math.PI)**2:1,f=cu(i/610),p=this.gesto===`brisa`?.058*Math.sin(2*Math.PI*f)*Math.sin(Math.PI*f):(n?.105:.071)*Math.sin(3*Math.PI*f)*(1-f)**2*2.1,m=Math.cos(p)*d,h=Math.sin(p)*d;for(let t=a*3;t<o*3;t+=3){let n=r[t]-s,i=r[t+1]-c;e.array[t]=s+m*n-h*i,e.array[t+1]=c+h*n+m*i,e.array[t+2]=l+d*(r[t+2]-l)}}e.needsUpdate=!0}return!0}};function fu(e){let t=Math.max(10,...e),n=e.filter(e=>e===t).length;return t>10&&n<=4&&n<e.length?t:1/0}function pu(e,t,n,r,i){let a=e.area,o=Fr(e.focal/e.distance/22,.56,1),s=[],c=e=>{let t=e.radio+2;e.x=Fr(e.x,a.left+t,a.right-t),e.y=Fr(e.y,a.top+t,a.bottom-t)};for(let l of t){let t=e.project(Vn(l,rr)),{x:u,y:d}=t;if(!t.visible||u<a.left-18||u>a.right+18||d<a.top-18||d>a.bottom+18)continue;let f=r&&l.q===0&&l.r===0,p=n.get(_t(l.q,l.r))??10,m=l.q===i?.q&&l.r===i.r,h={cell:l,ancla:t,x:u,y:d,radio:f?20:p>10?Math.max(12,16*o):Math.max(p<10?10:9,12*o),puntos:p,central:f,elegida:m};c(h),s.push(h)}let l=s.map(()=>({x:0,y:0,n:0}));for(let e=0;e<48;e++){let e=!1;for(let t=1;t<s.length;t++){let n=s[t];for(let r=0;r<t;r++){let i=s[r],a=n.radio+i.radio+5,o=n.x-i.x,c=n.y-i.y;if(Math.abs(o)>=a||Math.abs(c)>=a)continue;let u=Math.sqrt(o*o+c*c);if(u>=a-.1)continue;let d=(a-u)*.56,f=u?d*o/u:d,p=u?d*c/u:0;l[t].x+=f,l[t].y+=p,l[t].n++,l[r].x-=f,l[r].y-=p,l[r].n++,e=!0}}if(!e)break;for(let e=0;e<s.length;e++){let t=l[e];if(!t.n)continue;let n=s[e],r=Math.max(1,Math.sqrt(t.n/3));n.x+=t.x/r,n.y+=t.y/r,c(n),t.x=t.y=t.n=0}}return s}function mu(e,t){let n,r=484;for(let i of e){let e=(i.x-t.x)**2+(i.y-t.y)**2;e<r&&(n=i,r=e)}return n}function hu(e,t,n,r){let{left:i,right:a,top:o,bottom:s}=e.area,c=e.project(Vn(n,rr)),l=Fr(1.95*e.focal/e.distance,25,157)+r/2+9,u=Fr(1.8*Math.sin(e.tilt)*e.focal/e.distance+17,36,134),d=(e,c)=>{let l=Fr(e,i+r/2+4,a-r/2-4),u=Fr(c,o+19,s-19);for(let e of t)if((e.cell.q!==n.q||e.cell.r!==n.r)&&Math.abs(e.y-u)<e.radio+19&&Math.abs(e.x-l)<e.radio+r/2+4)return;return{x:l,y:u}},{x:f,y:p}=c,m=d(f,p+u)??d(f+l,p)??d(f-l,p)??d(f,p-u-22);if(m)return m;for(let e=36;e<s-o+36;e+=36)for(let t of[f,f+l,f-l,i,a]){let n=d(t,p+e)??d(t,p-e);if(n)return n}}var gu=new U(16760403),_u={tarde:[16769978,3.25,16774384,16763040,1.95],dia:[16774105,3.1,14742527,16767683,1.88],noche:[9815807,1.5,10395619,9862850,1.06]};function vu(e){let t=e.getContext(`webgl2`,{alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:`low-power`});if(!t)return new xl(e);let n=new Ko({canvas:e,context:t,alpha:!0,antialias:!0});return n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.setClearColor(0,0),n}var yu=new Qt({color:16772246,side:2});function bu(e,t=.022){let n=[];if(e instanceof se){let t=e.children[0].geometry.getAttribute(`position`);for(let e=0;e<t.count;e++){let r=Math.abs(t.getX(e)),i=Math.abs(t.getZ(e));Math.max(r,r*.5+i*Math.sqrt(3)/2)>=qn-.001&&n.push(new W(t.getX(e),t.getY(e)+.025,t.getZ(e)))}n.sort((e,t)=>Math.atan2(e.z,e.x)-Math.atan2(t.z,t.x))}else for(let e=0;e<6;e++){let[t,r]=or(e);n.push(new W(t,-.038,r))}let r=[],i=[];for(let[e,a]of n.entries()){r.push(a.x*1.006,a.y,a.z*1.006,a.x*(1-t),a.y,a.z*(1-t));let o=e*2,s=(e+1)%n.length*2;i.push(o,s,o+1,s,s+1,o+1)}let a=new pn;a.setAttribute(`position`,new de(r,3)),a.setIndex(i);let o=new P(a,yu);return o.raycast=()=>{},e.add(o),o}var xu=class{compacta=!1;invierno=!1;cubierto=!1;camera=new Zn;scene=new ln;root=new se;land=new Gn;obras=new fr;selected=[];working=!1;paisaje=new se;material=new B({vertexColors:!0,side:2});zona;sun=new Te;ambient=new b;draw;agua;papel;fx;brisa=new Cc;oleaje=new vc;nightWindows=new WeakMap;ray=new Pe(new W,new W(0,-1,0));movimientoReducido=matchMedia(`(prefers-reduced-motion: reduce)`);still=this.movimientoReducido.matches;lastFx=-1/0;lastBusy=!1;w=1;h=1;light=`tarde`;open=[];valores=new Map;propuesta;puntas=[];cierres=new Set;opciones(e,t,n,r=new Set,i=new Map,a=!1){this.cierres=r,this.puntas=this.mapa?il(this.mapa,t,n,i,a):[],this.open=e,this.valores=t,this.mejor=fu([...t.values()].filter(e=>e>0)),this.camera.dirty=!0,this.visibles=this.guias(),this.lastFx=-1/0}visibles=[];get marcas(){return this.visibles}mejor=1/0;seleccionRegion=[];relojRegion=0;festejo;destacar(e,t=2950){clearTimeout(this.relojRegion),this.seleccionRegion=e,this.lastFx=-1/0,t&&e.length&&(this.relojRegion=window.setTimeout(()=>this.destacar([]),t))}celebrar(e){if(!e.length)return;let t=e.map(e=>{let t=Vn(e,this.mapa?.get(e)?.def.kind===`lago`?-.16:.08);return{centro:t,borde:Array.from({length:6},(e,n)=>{let[r,i]=or(n,1.97);return new W(r,0,i).add(t)})}}),[n,r,i]=e,a=t[0].centro.clone();i&&Ft(n,r)===1&&Ft(r,i)===1&&Ft(n,i)===1&&a.add(t[1].centro).add(t[2].centro).multiplyScalar(1/3),a.y=.21,this.festejo={inicio:performance.now(),fichas:t,vertice:a},this.lastFx=-1/0}iluminarObjetivo(e){if(!this.festejo)return;let{inicio:t,fichas:n,vertice:r}=this.festejo,i=this.still?1.26:e-t/1e3,a=Fr((2.4-i)/.54,0,1),o=this.fx,s=this.camera,c=Fr(s.focal/s.distance,14,44);o.save(),o.lineJoin=`round`;for(let[e,t]of n.entries()){let l=i-.44*e/Math.max(1,n.length-1);if(l<0)continue;let u=t.borde.map(e=>s.project(e));if(u.some(e=>!e.visible))continue;let d=a*Fr(l/.16,0,1),f=Math.max(0,1-Math.abs(l-.2)/.42);o.beginPath();for(let e of u)o.lineTo(e.x,e.y);o.closePath(),o.globalAlpha=d*(.1+.26*f),o.fillStyle=`#ffe384`,o.fill(),o.globalAlpha=d*.8,o.lineWidth=4.8+f*2,o.strokeStyle=`#9a581e`,o.stroke(),o.globalAlpha=d,o.lineWidth=2.6+f*2,o.strokeStyle=f>.35?`#fffbd0`:`#ffdd74`,o.stroke();let p=Fr(l/.6,0,1);if(p>0&&p<1){let e=t.centro.clone().lerp(r,p);e.y+=Math.sin(p*Math.PI)*.9;let n=s.project(e);this.estrella(n.x,n.y,c*.36*Math.sin(p*Math.PI))}}let l=s.project(r);if(l.visible&&i>.65){let e=Fr((i-.65)/.33,0,1),t=c*(.46+Math.sin(e*Math.PI)*.28);o.globalAlpha=a*e;let n=o.createRadialGradient(l.x,l.y,0,l.x,l.y,t*2.5);n.addColorStop(0,`#fff9ac`),n.addColorStop(.38,`#ffbe42bd`),n.addColorStop(1,`#ffb43500`),o.fillStyle=n,o.fillRect(l.x-t*2.5,l.y-t*2.5,5*t,5*t),this.estrella(l.x,l.y,t),this.estrella(l.x-1.1*t,l.y-t*.6,t*.32),this.estrella(l.x+.95*t,l.y+t*.54,t*.22)}o.restore()}estrella(e,t,n){let r=this.fx,i=n*.12;r.beginPath(),r.moveTo(e,t-n),r.quadraticCurveTo(e+i,t-i,e+n*.78,t),r.quadraticCurveTo(e+i,t+i,e,t+n),r.quadraticCurveTo(e-i,t+i,e-n*.78,t),r.quadraticCurveTo(e-i,t-i,e,t-n),r.lineWidth=1.4,r.strokeStyle=`#a35913`,r.stroke(),r.fillStyle=`#fffde3`,r.fill()}marcarRegion(e,t){if(!e.length)return;let n=new Set(e.map(V)),r=this.fx;r.save(),r.lineJoin=r.lineCap=`round`,r.beginPath();for(let t of e){let e=this.mapa?.get(t)?.def.kind===`lago`,i=Vn(t,e?-.21:.07);for(let e=0;e<6;e++)if(!n.has(V(Bt(t,e))))for(let t of[e-1,e]){let[n,a]=or(t),o=this.camera.project(new W(n,0,a).add(i));t===e?r.lineTo(o.x,o.y):r.moveTo(o.x,o.y)}}r.globalAlpha=.58,r.strokeStyle=`#4a361b`,r.lineWidth=4,r.stroke(),r.globalAlpha=.86+.13*Math.cos(t*4),r.lineWidth=2.1,r.strokeStyle=`#ffea88`,r.stroke(),r.restore()}marcarRumbo(e,t,n,r){if(r?.trazado){let i=this.fx,a=Yt(r.patron,t),o=this.mapa?ol(this.mapa,e,n,r):0;i.save();for(let t=0;t<6;t++){let s=!!(r.bloqueos&1<<t),c=!!(r.enlaces&1<<t);if(o&1<<t){let n=t*Math.PI/3,r=Vn(e,.1).add(new W(Math.cos(n)*qn,0,-Math.sin(n)*qn)),a=new W(Math.sin(n),0,Math.cos(n)).multiplyScalar(.52),o=this.camera.project(r.clone().sub(a)),s=this.camera.project(r.add(a));o.visible&&s.visible&&(i.lineCap=`round`,i.beginPath(),i.moveTo(o.x,o.y),i.lineTo(s.x,s.y),i.strokeStyle=`#16533e`,i.lineWidth=4.6,i.stroke(),i.strokeStyle=`#bcffd6`,i.lineWidth=2.1,i.stroke())}if(!s&&!c&&!a.includes(t))continue;let l=t*Math.PI/3,u=this.camera.project(new W(Math.cos(l)*1.71,0,-Math.sin(l)*1.71).add(Vn(e,n===`lago`?-.12:.16)));u.visible&&(i.beginPath(),i.arc(u.x,u.y,s||c?8.5:5,0,2*Math.PI),i.fillStyle=c?`#087555`:s?`#ad3a1d`:Ne(n,r.patron)===`agua`?`#129cc0`:`#da862a`,i.fill(),i.lineWidth=1.6,i.strokeStyle=`#fff7d2`,i.stroke(),(c||s)&&(i.beginPath(),i.lineWidth=2,i.lineCap=`round`,i.lineJoin=`round`,c?(i.moveTo(u.x-3.6,u.y),i.lineTo(u.x-1,u.y+2.5),i.lineTo(u.x+3.8,u.y-3)):(i.moveTo(u.x-2.5,u.y-2.5),i.lineTo(u.x+2.5,u.y+2.5),i.moveTo(u.x+2.5,u.y-2.5),i.lineTo(u.x-2.5,u.y+2.5)),i.stroke()))}i.restore();return}if(t<0)return;let i=this.fx,a=n===`bosque`?[t,(t+2)%6]:[t];i.save();let o=Vn(e,n===`lago`?-.18:.14);for(let e of a){let t=e*Math.PI/3,r=this.camera.project(new W(Math.cos(t)*1.7,0,-Math.sin(t)*1.7).add(o));r.visible&&(i.beginPath(),i.arc(r.x,r.y,4.2,0,2*Math.PI),i.fillStyle=n===`bosque`||n===`lago`?`#46d4ea`:`#ffce65`,i.lineWidth=4,i.strokeStyle=`#23594e`,i.stroke(),i.lineWidth=1.6,i.strokeStyle=`#fff9d5`,i.stroke(),i.fill())}i.restore()}agrupadas=0;get fueraDeVista(){return this.open.length-this.visibles.length-this.agrupadas}celdas=[];navegacion=new Vc;transporte=new rl;get servicios(){return this.transporte.activas}precaucion;mallas=new Map;ribera;borde=``;arranque=!1;pulso;asiento=new du;bandurrias=new Oc;foco;entorno=new se;ocultas=new Set;mapa;casas=[];nombre(e,t=!1){let n=this.mapa?.get(e);if(!n||!this.mapa)return``;let r=this.land.at(e)?.children[0],i=r instanceof P?r.geometry.userData.cordillera?.familia:void 0,a=lt(n.def),o=Ps(n,this.mapa,this.casas,i);return!t||o===H[a]||a===`pueblo`?o:a===`monte`?o+` · `+Ps(n,this.mapa,this.casas):H[a]+` · `+o}ubicaciones=new Set;chosen;aro;constructor(e,t,n){this.draw=vu(e),this.fx=n.getContext(`2d`),this.papel=t.getContext(`2d`),this.agua=new Jl(t),this.root.add(this.land.group,this.paisaje,this.obras.group),this.scene.add(this.root,this.sun,this.sun.target,this.ambient,this.navegacion.grupo,this.transporte.grupo);let r=this.sun;r.layers.enable(1),this.ambient.layers.enable(1),r.castShadow=!0,r.shadow.mapSize.setScalar(1536),r.shadow.normalBias=.019,r.shadow.bias=-26e-5,r.shadow.intensity=.84,this.setLight(`tarde`),this.camera.surface=(e,t)=>{this.ray.ray.origin.set(e,12,t);let n=this.land.group.children.filter(n=>Math.abs(n.position.x-e)<2&&Math.abs(n.position.z-t)<2);return this.ray.intersectObjects(n.map(e=>e.children[0]),!1)[0]?.point.y??-.38},e.addEventListener(`webglcontextrestored`,()=>{this.camera.dirty=this.draw.shadowMap.needsUpdate=!0})}windows(e=this.root){e.traverse(e=>{if(!(e instanceof P))return;let t=e.geometry.getAttribute(`color`);if(!t)return;let n=this.nightWindows.get(e);if(!n){n=[];for(let e=0;e<t.count;e++)Math.abs(t.getX(e)-gu.r)+Math.abs(t.getY(e)-gu.g)+Math.abs(t.getZ(e)-gu.b)<1e-4&&n.push(e,t.getX(e),t.getY(e),t.getZ(e));this.nightWindows.set(e,n)}for(let e=0;e<n.length;e+=4)this.light===`noche`?t.setXYZ(n[e],15,4.7,.34):t.setXYZ(n[e],n[e+1],n[e+2],n[e+3]);n.length&&(t.needsUpdate=!0)})}ajustarSol(){let{x:e,z:t,radio:n}=this.camera.limites,r=Math.max(14,n+5),i=this.light,a=this.sun;a.target.position.set(e,0,t),a.position.set(-19,i===`dia`?36:20,i===`noche`?-12:11);let o=Math.max(a.position.length(),r+2);a.position.setLength(o).add(a.target.position);let s=a.shadow.camera;Object.assign(s,{left:-r,right:r,top:r,bottom:-r,near:.15,far:Math.max(100,o+r)}),s.updateProjectionMatrix()}setLight(e){this.light=e;let[t,n,r,i,a]=_u[e];this.ambient.color.set(r),this.ambient.groundColor.set(i),this.ambient.intensity=a,this.sun.color.set(t),this.sun.intensity=n,this.ajustarSol(),this.cubierto&&dl(this.root,!1),this.windows(),this.cubierto&&dl(this.root,!0),this.draw.shadowMap.needsUpdate=this.camera.dirty=!0}litoral(e,t){let n=t+`|`+[...e.cells].map(([t,n])=>[t,lt(n.def),n.rot,Ee(n),N(n),S(n,e).join(``),$t(n.def)].join(`:`)).sort().join(`;`);if(this.borde!==n){this.borde=n,this.ribera&&=(this.ribera.removeFromParent(),this.ribera.geometry.dispose(),void 0);let r=Ar(e,t);r&&(this.ribera=new P(r,this.material),this.ribera.receiveShadow=!0,this.ribera.raycast=()=>{},this.paisaje.add(this.ribera))}let r=gt(e),i=_r(e),a=new Map;for(let[n,o]of e.cells){let s=lt(o.def),c=i.get(n),l=$t(o.def);if(!c&&s!==`lago`&&s!==`linde`&&(s!==`soto`||l===0))continue;let u=r.get(n)??-1,d=s===`lago`?ur(e,o.cell):``,f=[n,s,o.def.id,o.rot,l,Ee(o),N(o),u,t,d,c?JSON.stringify(c):``].join(`/`),p=this.mallas.get(f);if(!p){let n=jr(e,o.cell,s,t,l,u,c);p=new P(n,this.material),s===`lago`&&this.oleaje.incluir(p),p.position.copy(Vn(o.cell)),p.userData.cell=o.cell,p.userData.agua=s===`lago`||s===`termas`,p.receiveShadow=p.castShadow=!0,this.paisaje.add(p)}a.set(f,p)}for(let[e,t]of this.mallas)a.has(e)||(t.removeFromParent(),t.geometry.dispose());this.mallas=a,this.transporte.sync(e,r,a.values()),this.navegacion.sync(e,r,a.values(),this.transporte.lago)}sync(e,t,n=[],r,i){this.festejo=void 0,this.precaucion=void 0,this.destacar([]);let a=this.foco?.obj&&r&&V(this.foco.cell)===V(r)?this.foco.obj.position.y:void 0;this.quitarFoco(),this.asiento.terminar(),this.aro?.removeFromParent(),this.aro?.geometry.dispose(),this.aro=void 0,this.cubierto&&dl(this.root,!1),this.zona=this.agua.zona=t,this.celdas=[...e.cells.values()].map(e=>e.cell),this.ubicaciones=new Set(e.cells.keys()),this.camera.setCells(this.celdas,this.celdas.filter(t=>e.villages.has(V(t)))),this.arranque=!this.celdas.length,this.arranque&&(this.pulso=void 0),this.litoral(e,t),this.bandurrias.sync(e);let o=pr(e),s=o.find(e=>e.cell.q===r?.q&&e.cell.r===r?.r&&i===e.sector);this.selected=s?[s,...o.filter(e=>e!==s&&e.esquina===s.esquina)]:[],this.propuesta=void 0,this.puntas=[],this.mapa=e,this.casas=o,this.land.art=Sr(e,t,o);let c=Cr(e);this.land.sync(c),this.obras.sync(o,r,a!==void 0),this.root.updateMatrixWorld(!0),this.open=n,this.visibles=[],this.agrupadas=0,r&&!s&&this.vistaLejana&&(!this.chosen||V(this.chosen)!==V(r))&&this.camera.encuadrarObjetivo(r),this.chosen=s?void 0:r;let l=[...this.obras.chimneys];for(let e of this.mallas.values())for(let t of e.geometry.userData.chimneys??[])l.push(new W().fromArray(t).add(e.position));for(let{cell:e}of c.cells.values()){let t=this.land.at(e);t.userData.cell=e,gr(t);for(let e of t.userData.chimneys??[])l.push(new W().fromArray(e))}if(this.light===`noche`&&this.windows(),this.invierno&&dl(this.root,!0),this.brisa.sync(l,this.land.group),this.cubierto=this.invierno,r&&!s){let e=this.land.at(r)??this.detalleEn(r);e&&(this.aro=bu(e,this.compacta?.067:.022)),this.still||this.asentar(r,!1,a)}this.ajustarSol(),this.draw.shadowMap.needsUpdate=this.camera.dirty=!0}resize(e,t){this.w=e,this.h=t,this.camera.resize(e,t),this.camera.update(),this.visibles=this.guias(),this.agua.resize(e,t);let n=Math.min(2,devicePixelRatio,Math.sqrt(18e5/(e*t)));this.fx.canvas.width=Math.round(e*n),this.fx.canvas.height=Math.round(t*n),this.fx.setTransform(n,0,0,n,0,0),this.draw instanceof xl||(this.draw.setPixelRatio(Math.min(2.25,devicePixelRatio,Math.sqrt(25e5/(e*t)))),this.draw.setSize(e,t,!1))}postal(e,t,n=!1,r=0){this.quitarFoco(),this.asiento.terminar();let i=performance.now();return this.obras.tick(i),this.obras.tick(i+1e3),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0,su(this.scene,this.zona,this.light,e,t,this.celdas,this.invierno,n?this.mapa:void 0,r)}zoomCasa(){let e=this.selected[0];if(!e)return;let t=this.selected.reduce((e,t)=>e+t.x,0)/this.selected.length,n=this.selected.reduce((e,t)=>e+t.z,0)/this.selected.length,r=this.camera,i=e.ala?e.ala.angle+Math.PI/2:e.casa.angle,a=r.distanciaDetalle(e.pisos,this.selected.length),o=new Pe,s=1/0,c=r.yaw,l=29;for(let u of[28,43,57])for(let d of[-.27,.27,Math.PI-.27,Math.PI+.27,-.84,.84,Math.PI-.84,Math.PI+.84]){let f=i+d,p=u*Math.PI/180,m=new W(Math.cos(p)*Math.sin(f),Math.sin(p),Math.cos(p)*Math.cos(f)),h=new W(t,.28+e.pisos*.21,n).addScaledVector(m,a),g=.027*(u-28)+.22*Math.abs(Math.atan2(Math.sin(f-r.yaw),Math.cos(f-r.yaw)))+.24*Math.abs(Math.sin(d))+(e.ala?0:.86*(1-Math.cos(d)));if(!(g>=s)){for(let e of this.selected){let t=new W(e.x,.23+.31*e.pisos,e.z);o.set(h,t.clone().sub(h).normalize()),o.far=h.distanceTo(t);let n=o.intersectObject(this.root,!0)[0];n&&n.object.userData.casa?.esquina!==e.esquina&&(g+=2)}g<s&&(s=g,c=f,l=u)}}r.detail(t,n,e.pisos,c,l,a)}detalleEn(e){for(let t of this.mallas.values())if(V(t.userData.cell)===V(e))return t}asentar(e,t,n){let r=V(e),i=this.obras.group.children.filter(e=>V(e.userData.cell)===r),a=this.land.at(e),o=this.detalleEn(e);a&&i.push(a),o&&i.push(o),this.asiento.iniciar(i,performance.now(),t?`confirmar`:n===void 0?`colocar`:`apoyar`,n)}onda(e,t){this.still||(this.asentar(e,!0),this.pulso={p:Vn(e,t===`lago`?-.22:.04),t:performance.now()+65,tipo:t})}quitarFoco(){if(this.foco){if(this.foco.obj){for(let e of this.ocultas)e.visible=!0;this.ocultas.clear(),Jn(this.entorno),Jn(this.foco.obj),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0}this.foco=void 0,this.lastFx=-1/0}}ocultar(e){e&&e.visible&&(this.ocultas.add(e),e.visible=!1)}mirar(e,t,n,r,i,a){let o=n?.get(e),s=o&&[o.rot,$t(o.def),Ee(o),N(o)].join(`/`),c=n?void 0:i?wt(i):this.nombre(e,!0);if(this.foco&&V(this.foco.cell)===V(e)&&t===this.foco.tipo&&c===this.foco.nombre&&s===this.foco.modelo&&!!n==!!this.foco.obj)return;this.quitarFoco();let l;if(n){let r=He(e).filter(e=>{let r=lt(n.get(e)?.def);return r&&Ls(t,r)}),i=new Set(r.map(V).filter(e=>n.villages.has(e))),a=Qe(t)||[...i].some(e=>!Ee(n.cells.get(e))),o=a?pr(n):this.casas,s=new Map;if(a&&i.size)for(let e of this.obras.group.children){let t=e.userData.casa;e instanceof P&&t&&i.has(V(t.cell))&&s.set(V(t.cell)+`/`+t.sector,e)}let c=e=>{if(!a)return!1;let t=V(e.cell)+`/`+e.sector;return s.get(t)?.userData.casa.clave!==e.clave||(s.delete(t),!1)},u=Er(n,this.zona,o);if(l=u(e,t===`lago`?this.oleaje.material:this.material),this.scene.add(l),t===`lago`||r.some(e=>n.get(e)?.def.kind===`lago`)){this.ocultar(this.ribera);let e=Ar(n,this.zona);e&&this.entorno.add(new P(e,this.material))}l.updateMatrixWorld(!0),this.light===`noche`&&this.windows(l),this.invierno&&dl(l,!0);for(let e of r){let t=u(e,n.get(e)?.def.kind===`lago`?this.oleaje.material:this.material,c);this.entorno.add(t),this.ocultar(this.land.at(e)),this.ocultar(this.detalleEn(e))}for(let e of s.values())this.ocultar(e);this.entorno.children.length&&(this.scene.add(this.entorno),this.entorno.updateMatrixWorld(!0),this.light===`noche`&&this.windows(this.entorno),this.invierno&&dl(this.entorno,!0));let d=l.children[0];(d instanceof se||d instanceof P)&&bu(d),uu(l,this.still?250:0,this.ocultas.size>0),this.camera.dirty=this.draw.shadowMap.needsUpdate=!0}else if(!this.still){let t=this.land.at(e);t&&this.asiento.brisa(t,performance.now())}let u=n&&r&&!r.impedida?be(n,e,r):void 0;this.foco={obj:l,cell:e,tipo:t,premio:r,pista:a,nombre:c,modelo:s,inicio:performance.now(),grupo:u},this.lastFx=-1/0}get vistaLejana(){return this.camera.extenso&&this.camera.focal/this.camera.distance<7}guias(){let e=this.open;if(this.agrupadas=0,this.vistaLejana){let t=new Map,{left:n,right:r,top:i,bottom:a}=this.camera.area;for(let o of e){let{x:e,y:s,visible:c}=this.camera.project(Vn(o,rr));if(!c||e<n-18||e>r+18||s<i-18||s>a+18)continue;let l=Math.floor(e/34)+`,`+Math.floor(s/34),u=t.get(l);u&&this.agrupadas++,(!u||(this.valores.get(V(o))??10)>(this.valores.get(V(u))??10))&&t.set(l,o)}e=[...t.values()]}return pu(this.camera,e,this.valores,this.arranque,this.chosen)}pick(e){let t=mu(this.visibles,e);if(t)return{cell:t.cell,marcada:!0};let n=this.camera.cast(e).intersectObject(this.root,!0).find(e=>e.object.visible||e.object instanceof P&&this.ocultas.has(e.object));if(n){let e=n.object.userData.cell??n.object.parent?.userData.cell;if(e)return{cell:e,casa:n.object.userData.casa}}let r=this.camera.plane(e,rr);if(!r)return;let i=zt(r.x,r.z);if(!this.ubicaciones.has(V(i)))return{cell:i,marcada:this.visibles.some(e=>V(e.cell)===V(i)&&Math.hypot(e.ancla.x-e.x,e.ancla.y-e.y)<=e.radio)}}frame(e){this.still!==this.movimientoReducido.matches&&(this.still=this.movimientoReducido.matches,this.lastFx=-1/0);let t=this.camera;(t.busy||t.dirty||this.lastBusy)&&t.update(e);let n=this.foco,r=!!n?.obj&&!this.still&&uu(n.obj,e-n.inicio,this.ocultas.size>0),i=this.asiento.tick(e),a=this.obras.tick(e)||i||r,o=t.busy||a,s=this.draw instanceof xl,c=t.dirty;(c||a||this.working)&&this.brisa.invalidar();let l=this.navegacion.tick(e,this.still||s),u=this.transporte.tick(e,this.still||s),d=l||u||c||a||this.working||o!==this.lastBusy;if(!a&&!this.working||s&&a||(this.draw.shadowMap.needsUpdate=!0),this.working=a,d){t.dirty&&(this.visibles=this.guias());let r=this.draw;if(s&&(o!==this.lastBusy||t.dirty)){let e=o?t.busy?35e4:82e4:19e5;r.setPixelRatio(Math.min(o?1:2,Math.sqrt(e/(this.w*this.h)))),r.setSize(this.w,this.h)}this.lastBusy=o,this.oleaje.cuadro(e,this.still),r.render(this.scene,t.cam),c&&(this.agua.compose(t,this.light,n?.obj?[...this.celdas,n.cell]:this.celdas,this.invierno),this.grilla()),t.dirty=!1}else this.draw instanceof Ko&&!o&&!this.still&&!n?.obj&&t.focal/t.distance>10&&this.oleaje.animar(e,this.draw,this.scene,t.cam);this.agua.draw(e,o),this.festejo&&e-this.festejo.inicio>=2400&&(this.festejo=void 0,this.lastFx=-1/0),(d||this.lastFx===-1/0||!this.still&&e-this.lastFx>48)&&(this.overlay(this.still?0:e*.001),this.lastFx=e)}overlay(e){let t=this.fx,n=this.camera;t.clearRect(0,0,this.w,this.h),this.invierno&&ml(t,e,this.w,this.h);let r=this.light===`noche`,i=this.still||this.lastBusy||!!this.foco?.obj||!!this.festejo;if(this.brisa.draw(t,n,e,r,this.invierno,this.zona===`lacar`,i),this.bandurrias.draw(t,n,e,!r&&!i),this.pulso){let r=(e*1e3-this.pulso.t)/740;if(r>=1)this.pulso=void 0;else if(r>0){let{p:e}=this.pulso,i=n.project(e),a=(1.9+r*1.32)*n.focal/n.distance;i.visible&&(t.globalAlpha=(1-r)*.64,t.beginPath(),t.ellipse(i.x,i.y,a,a*Math.sin(n.tilt),0,0,2*Math.PI),t.strokeStyle=this.pulso.tipo===`lago`?`#dafef4`:`#fff1b9`,t.lineWidth=1.7,t.stroke(),t.globalAlpha=1,this.destellos(e,r,this.pulso.tipo))}}if(this.selected.length)for(let[r,i]of this.selected.entries()){let a=this.obras.cima(i)+.035,o=n.project(new W(i.x,a,i.z));if(!o.visible)continue;let s=r===0?6:3,c=o.y-6+Math.sin(e*3)*1.4;t.beginPath(),r===0?(t.moveTo(o.x-s,c-s*.9),t.lineTo(o.x,c+s*.28),t.lineTo(o.x+s,c-s*.9),t.closePath()):t.arc(o.x,c,s,0,2*Math.PI),t.strokeStyle=`#462412`,t.lineWidth=2,t.lineJoin=`round`,t.stroke(),t.fillStyle=r===0?`#fff6b8`:`#ffcd67`,t.fill()}let a=this.foco;if(this.seleccionRegion.length?this.marcarRegion(this.seleccionRegion,e):a?.grupo?.length&&this.marcarRegion(a.grupo,e),this.festejo&&this.iluminarObjetivo(e),!n.enPaseo&&this.puntas.length&&!this.vistaLejana&&!this.chosen&&!a?.premio){t.save();let e=n.focal/n.distance;for(let{cell:r,lado:i,agua:a,activa:o}of this.puntas){if(!a&&!o&&e<12)continue;let s=i*Math.PI/3,c=Vn(r,a?.04:.08),l=n.project(new W(Math.cos(s)*1.83,0,-Math.sin(s)*1.83).add(c));if(l.visible){if(a)t.beginPath(),t.arc(l.x,l.y,4.3,0,Math.PI*2),t.fillStyle=`#118ab0`,t.fill(),t.strokeStyle=`#fff5cd`,t.lineWidth=1.7,t.stroke();else{let e=n.project(c);t.save(),t.translate(l.x,l.y),t.rotate(Math.atan2(l.y-e.y,l.x-e.x)),t.beginPath(),o?(t.moveTo(-2.2,-4),t.lineTo(2.2,0),t.lineTo(-2.2,4)):(t.moveTo(0,-2.6),t.lineTo(0,2.6)),t.lineCap=t.lineJoin=`round`,t.strokeStyle=o?`#88451d`:`#734925cc`,t.lineWidth=o?5.6:4,t.stroke(),t.strokeStyle=o?`#fff2ad`:`#fff1c4`,t.lineWidth=o?2.6:1.8,t.stroke(),t.restore()}}}t.restore()}if(this.chosen&&this.mapa){let e=this.mapa.get(this.chosen);e&&(this.propuesta||!Ee(e))&&this.marcarRumbo(e.cell,N(e),lt(e.def),this.propuesta)}else a?.premio&&this.marcarRumbo(a.cell,a.premio.giro,a.tipo,a.premio);if(!n.enPaseo&&this.visibles.length&&this.pintarGuias(e),this.precaucion){let e=Vn(this.precaucion,.05);if(n.project(e).visible){t.save(),t.lineJoin=`round`,t.beginPath();for(let r=0;r<6;r++){let i=Math.PI*(r+.5)/3,a=n.project(e.clone().add(new W(1.65*Math.cos(i),0,1.65*Math.sin(i))));r?t.lineTo(a.x,a.y):t.moveTo(a.x,a.y)}t.closePath(),t.fillStyle=`#ffbb3b33`,t.fill(),t.strokeStyle=`#fff8d4`,t.lineWidth=4,t.stroke(),t.strokeStyle=`#b16021`,t.lineWidth=2,t.setLineDash([5,4]),t.stroke(),t.restore()}}this.foco&&this.etiqueta()}destellos(e,t,n){let r=this.fx,i=this.camera,a=n===`lago`||n===`termas`,o=n===`bosque`||n===`monte`,s=a?[`#b2ffff`,`#fffde8`]:o?[`#adc558`,`#f3b644`]:[`#ffdd98`,`#fffbea`],c=Fr(.045*i.focal/i.distance,1.3,3);r.save();for(let n=0;n<15;n++){let a=2.4*n+e.x,l=Fr((t-n%4*.032)*1.2,0,1),u=1.58+l*(.42+.2*Math.cos(n*7)),d=4*l*(1-l)*(.28+n%5*.095),f=i.project(new W(e.x+Math.sin(a)*u,e.y+d,e.z+Math.cos(a)*u));f.visible&&(r.globalAlpha=.88*Math.sin(Math.PI*l),r.fillStyle=s[n%2],r.beginPath(),r.ellipse(f.x,f.y,c*(o?1.45:1),c*(o?.6:1),a+l*4,0,2*Math.PI),r.fill())}r.restore()}etiqueta(){let{cell:e,tipo:t,premio:n,pista:r}=this.foco,i=this.fx,a=this.camera;if(!a.project(Vn(e,-.38)).visible)return;let o=n?.extra,s=n?.impedida?r||`No encaja`:n?`+`+n.puntos+` pts`+(r?`  ·  `+r:``)+(o?`  ·  +`+o+(o===1?` turno`:` turnos`):r?``:n.cortes?`  ·  `+n.cortes+(n.cortes===1?` corte`:` cortes`):n.encajes?`  ·  `+n.encajes+(n.encajes===1?` enlace`:` enlaces`):``):this.foco.nombre||H[t];i.save(),i.font=`bold 14px DM, sans-serif`;let c=Math.ceil(i.measureText(s).width)+24,l=hu(a,this.visibles,e,c);if(!l)return i.restore();let{x:u,y:d}=l;i.beginPath(),i.roundRect(u-c/2,d-15,c,30,15),i.shadowColor=`#36251850`,i.shadowBlur=8,i.shadowOffsetY=2,i.fillStyle=n?.impedida?`#8e432d`:o?`#aa4825`:n?`#15493e`:`#fffae5`,i.fill(),i.shadowColor=`transparent`,i.lineWidth=1.25,i.strokeStyle=n?`#fff1bc`:`#bf935b`,i.stroke(),i.fillStyle=n?`#fffbe8`:`#21493c`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(s,u,d+.45),i.restore()}grilla(){let e=this.papel,t=this.camera,n=this.light===`noche`,r=this.foco?.obj?V(this.foco.cell):``,i=this.arranque?1:Fr((t.tilt-.32)/.54,0,1);if(e.save(),i){e.globalAlpha=i;for(let{cell:i,central:a,puntos:o,elegida:s}of this.visibles){if(s||V(i)===r||this.compacta&&!a)continue;let c=o!==10,l=o>=30,u=Vn(i,rr);e.beginPath();let d=!0;for(let n=0;n<6;n++){let[r,i]=or(n,1.9),a=t.project(new W(r,0,i).add(u));if(!a.visible){d=!1;break}e.lineTo(a.x,a.y)}d&&(e.closePath(),e.lineWidth=a?2:1,e.fillStyle=a?`#fffbdfbd`:l?`#ffcf676b`:c?`#fff9db6b`:`#fffde733`,e.fill(),a||e.setLineDash([4,4]),e.strokeStyle=a?`#b16931`:n?`#fff6ca7a`:l?`#a75e1d`:`#345b4575`,e.stroke(),e.setLineDash([]))}}e.restore()}pintarGuias(e){let t=this.fx,n=this.camera,r=this.foco?.obj?V(this.foco.cell):``;t.save(),t.lineCap=`round`;for(let e of this.visibles)V(e.cell)!==r&&(this.compacta&&e.elegida||Math.hypot(e.x-e.ancla.x,e.y-e.ancla.y)<=e.radio+1||(t.beginPath(),t.moveTo(e.ancla.x,e.ancla.y),t.lineTo(e.x,e.y),t.strokeStyle=`#203f37ab`,t.lineWidth=3,t.stroke(),t.strokeStyle=`#fff7dd`,t.lineWidth=1.5,t.stroke(),t.beginPath(),t.arc(e.ancla.x,e.ancla.y,2.3,0,Math.PI*2),t.fillStyle=`#fff7dd`,t.fill()));for(let i of this.visibles){if(V(i.cell)===r)continue;let{central:a,radio:o,puntos:s,elegida:c}=i;if(s<=0){c||this.marcaIncompatible(i);continue}if(!c&&!this.propuesta&&this.cierres.has(V(i.cell))&&(t.save(),t.globalAlpha=1,t.beginPath(),t.arc(i.x,i.y,this.compacta?13.5:o+3,0,2*Math.PI),t.lineWidth=4,t.strokeStyle=`#fff8df`,t.stroke(),t.lineWidth=2.5,t.strokeStyle=`#087ba3`,t.stroke(),t.restore()),this.compacta&&!a){c||this.marcaMovil(i);continue}let l=s!==10,u=s>=30,d=c&&Math.hypot(i.x-i.ancla.x,i.y-i.ancla.y)<=o?Fr((1.04-n.tilt)/.24,0,1):1;d&&(t.globalAlpha=d,a&&(t.beginPath(),t.arc(i.x,i.y,o+5+1.3*Math.sin(e*3),0,Math.PI*2),t.fillStyle=`#fffad737`,t.fill()),t.beginPath(),t.arc(i.x,i.y,o,0,Math.PI*2),t.fillStyle=c?`#ffdf94`:a?`#b7552f`:u?`#ba5126`:l?`#216353`:`#285749e3`,t.fill(),t.strokeStyle=c?`#275044`:a||u?`#fff4cf`:`#ffffe7dd`,t.lineWidth=1.5,t.stroke(),t.beginPath(),c?(t.moveTo(i.x-o*.43,i.y),t.lineTo(i.x-o*.1,i.y+o*.3),t.lineTo(i.x+o*.47,i.y-o*.34),t.strokeStyle=`#204f42`,t.lineWidth=2.5,t.stroke()):l?(t.font=`bold `+Math.max(this.compacta?12:0,Math.round(o*.9))+`px DM, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffffec`,t.fillText(String(s),i.x,i.y+.4,o*1.7)):(t.moveTo(i.x-o*.44,i.y),t.lineTo(i.x+o*.44,i.y),t.moveTo(i.x,i.y-o*.44),t.lineTo(i.x,i.y+o*.44),t.strokeStyle=`#fffceb`,t.lineWidth=a?2.6:1.8,t.stroke()))}t.restore()}marcaIncompatible(e){let t=this.fx;t.save(),t.translate(e.x,e.y);let n=e.puntos===0;t.lineCap=t.lineJoin=`round`,t.globalAlpha=this.propuesta?.47:n?.85:.55,t.strokeStyle=this.light===`noche`?`#ffe9bc`:n?`#96501c`:`#664938`,t.lineWidth=n?1.9:1.6,t.beginPath(),t.arc(0,0,n?5.8:2.8,n?.05:0,n?5.42:2*Math.PI),n&&(t.lineTo(4,-8),t.moveTo(4,-4.4),t.lineTo(0,-4)),t.stroke(),t.restore()}marcaMovil(e){let t=this.fx,n=e.puntos===this.mejor&&!this.propuesta,r=this.light===`noche`,i=this.visibles.length>12&&this.camera.tilt>.86&&Math.hypot(e.x-e.ancla.x,e.y-e.ancla.y)<=e.radio,a=n?5.5:this.propuesta||i?3:4.5;t.save(),n&&(t.beginPath(),t.arc(e.x,e.y,11,0,Math.PI*2),t.fillStyle=`#ffd27b`,t.fill(),t.strokeStyle=`#a96821`,t.lineWidth=1,t.stroke()),t.globalAlpha=n?1:this.propuesta?.46:i?.61:.84,t.beginPath(),t.moveTo(e.x-a,e.y),t.lineTo(e.x+a,e.y),t.moveTo(e.x,e.y-a),t.lineTo(e.x,e.y+a),n||(t.strokeStyle=r?`#15352f`:`#fff8df`,t.lineWidth=4,t.stroke()),t.strokeStyle=n?`#763c14`:r?`#fff2cc`:`#305c4d`,t.lineWidth=1.8,t.stroke(),t.restore()}},q=e=>document.getElementById(e),J=e=>q(e),Su=e=>`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,Cu={port:Su(`<path d="m2 10 10-8 10 8M5 8v12h14V8M10 20v-7h4v7M3 20h18"/>`),home:Su(`<path d="m2 16 6-10 4.6 7.3 3.6-5.8L22 16H2Zm3 3.6h14"/><circle cx="13.9" cy="5" r="1.6"/>`),map:nn(`fit`),tarde:Su(`<path d="M2 16h20M5 20h14M6.5 16a5.5 5.5 0 1 1 11 0M12 4v2M4.2 8l1.5 1.5M18.3 9.5 20 8"/>`),dia:Su(`<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5 6 6m12 12 1.5 1.5m0-15L18 6M6 18l-1.5 1.5"/>`),noche:Su(`<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14ZM17 3v5m-2.5-2.5h5"/>`),hide:Su(`<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`),inspect:Su(`<circle cx="10" cy="10" r="6.7"/><path d="m15 15 6 6M7 10h6M10 7v6"/>`)},wu=q(`nombreJuego`).textContent.trim(),Tu=!1,Eu,Du,Y,Ou,ku=0,Au=!1,ju=e=>`+`+e+(e===1?` turno`:` turnos`),Mu=0,Nu=(Number(Pn(`sellos`))||0)&7,Pu=Nu===7&&Pn(`estacion`)===`invierno`,Fu=Pn(`follaje`)===`lacar`?`lacar`:`bariloche`,Iu=`tarde`,X,Lu=new Map;function Ru(e,t){let n=Lu.get(e);return e===`monte`?j(Y.board,Y.seed,Y.patron(e)===`deshielo`,t,n):n!==void 0&&(e!==`soto`||It(Y.board,t,Y.seed).includes(n))?n:e===`bosque`?br(Y):e===`hosteria`||e===`mercado`||e===`refugio`?z(Y.board,Y.seed,e):e===`pueblo`?Y.disenoCasas():Le(Y.board,Y.seed,e,t)}var zu=new E,Bu=e=>zu.leer(Y,e),Vu=new WeakMap,Hu=J(`giro`),Z=null,Uu=!1,Q=new xu(q(`game`),q(`mar`),q(`fx`)),$=Q.camera,Wu=q(`settings`),Gu=q(`metas`),Ku=[`port`,`home`,`map`],qu=document.querySelector(`nav`),Ju=document.querySelector(`main`),Yu=as(Ju,$),Xu=q(`bautismo`),Zu=q(`nombreLago`),Qu=J(`bautizar`),$u=matchMedia(`(max-width: 600px), (orientation: landscape) and (max-height: 550px), (pointer: coarse)`),ed=q(`game`).getAttribute(`aria-label`),td=new Map,nd=new Map,rd=0,id=Pn(`sugerencias`)===`si`,ad={caminos:[],ferris:[],repartos:[]};function od(e,t=2300){clearTimeout(rd),q(`toast`).hidden=!e,q(`toast`).textContent=e,e&&(rd=window.setTimeout(()=>{q(`toast`).hidden=!0},t))}function sd(){if(Au)return;Ou=Rn(Y,Ou);let e=Nu;F.forEach((e,t)=>{Ot(Y.logros,t)&&(Nu|=1<<t)}),e!==Nu&&An(`sellos`,String(Nu)),Y.puntos>ku&&(ku=Y.puntos,An(Fn(`infinito`),String(ku))),Mn||od(`El guardado local está desactivado`)}var cd=e=>`<img src="`+td.get(e)+`" alt="`+H[e]+`">`,ld=new Map;function ud(e,t=!1,n=!1){let r=t?`recta`:n&&e===`monte`?`deshielo`:n&&e===`bosque`?`recta`:void 0;if(!r)return cd(e);let i=[Fu,e,r].join(`/`);if(!ld.has(i)){let t=document.createElement(`canvas`);yr(t,e,Fu,r,r===`deshielo`?5:0,0,r===`deshielo`?21:0),ld.set(i,t.toDataURL())}let a=t?`Casas con calle`:e===`monte`?`Deshielo`:`Arroyo`;return`<img src="`+ld.get(i)+`" alt="`+a+`">`}function dd(e){Z&&Zd();let t=Kt[e-g.length-bn.length];if(t){let{cantidad:e,celdas:n}=Y.distancias[t];if(!n.length)return;$.encuadrarObjetivo(n[n.length-1]),Q.destacar(n,4800);let r=e===5?`Conectá el segundo caserío`:e+`/5 tramos`;od(Mt[t].titulo+` · `+r,3400);return}if(e>=g.length){let t=bn[e-g.length],n=wn(Y.board,t);if(!n.length)return;$.encuadrarObjetivo(n[0]),Q.destacar(n,4400);let r=Ye(t,n.length),i=t===`lago`&&n.length>=6&&!Y.lago(n[0])?.nombre?` · Tocá el lago para nombrarlo`:r.puntos?` · +`+r.puntos+` pts`:``;od(r.titulo+` · `+n.length+`/`+r.meta+i,3600);return}let n=g[e],r=Y.regiones[e],i=_n(Y.board,r.inicio);$.encuadrarObjetivo(i[0]),Q.destacar(i,4400),od([`Extendé el bosque`,`Sumá cerros`,`Conectá casas por calle`,`Extendé el lago`,`Separá las casas de la orilla 3 pasos`][e]+` · `+r.cantidad+`/`+n.meta+` · +50 pts`,3600)}var fd=Us(ud,e=>Td(`objetivo`,e)),pd=J(`bandera`),md,hd=Ds(q(`logro`),cd,e=>Td(`objetivo`,e));function gd(){if(!$u.matches)return;pd.classList.toggle(`nuevo`,!!md);let e=fd.metas.filter(e=>e.posibles.length).length+Number(ps(Y)),t=Z&&`kind`in Z?Z.premio:null,n=fd.metas.filter(e=>us(e,t)).length+Number(!!t?.reto)+(t?.distancias.length??0),r=n||e;pd.hidden=Y.fin,pd.classList.toggle(`listo`,n>0),pd.querySelector(`span`).textContent=n?`✓`:``,r?pd.dataset.aviso=n?`✓`:``:delete pd.dataset.aviso;let i=md?` · Nuevo objetivo, `+(md.ruta===3?Y.reto?.titulo:fd.metas[md.ruta]?.titulo):``;pd.setAttribute(`aria-label`,`Objetivos`+i+(r?` · `+r+(n?` en la vista previa`:r===1?` disponible`:` disponibles`):``))}pd.onclick=()=>Td();var _d=q(`consigna`),vd=()=>Y.avanceObjetivos?.turnos.length??0,yd=Array.from(q(`rumbos`).querySelectorAll(`button`)),bd=q(`tramos`);bd.innerHTML=`<i></i>`.repeat(12),q(`rumboFinal`).innerHTML=nn(`star`)+`Objetivos cumplidos`;var xd=[];function Sd(e,t){if(e.actual>=e.meta)return`✓`;if(e.doble)return e.primero+`/`+e.meta+` · `+e.actual+`/`+e.meta;if(e.id===`plaza`){let n=ut(t).pueblos[0]?.casas.length??0;return n<e.meta?n+`/`+e.meta:`0/1`}return e.actual+`/`+e.meta}function Cd(e=Y.board){let t=Y.avanceObjetivos;if(_d.hidden=!t,!t)return;let n=t.turnos.length,r=e!==Y.board;r||(xd=pt(Y.board,t),q(`rumbos`).hidden=!xd.length,q(`rumboFinal`).hidden=!!xd.length,_d.classList.toggle(`completa`,!xd.length),bd.setAttribute(`aria-valuenow`,String(n)),Array.from(bd.children).forEach((e,t)=>e.classList.toggle(`hecho`,t<n))),(r?pt(e,t,Y.board):xd).forEach((t,n)=>{let i=yd[n],a=t.id===`plaza`&&(ut(e).pueblos[0]?.casas.length??0)<t.meta?`pueblo`:t.pieza,o=[t.id,a,Fu].join(`/`);i.dataset.clave!==o&&(i.dataset.clave=o,i.classList.toggle(`doble`,t.doble),i.innerHTML=ud(a,t.id===`calle`||t.id===`redes`)+`<span><b>`+(t.doble?`2 `:``)+t.titulo+`</b><strong></strong></span>`);let s=Sd(t,e),c=Sd(xd[n],Y.board),l=r&&c!==s,u=l&&(t.actual<xd[n].actual||t.primero<xd[n].primero);i.classList.toggle(`anticipo`,l&&!u),i.classList.toggle(`retroceso`,u),i.classList.toggle(`lista`,t.actual>=t.meta);let d=i.querySelector(`strong`);d.textContent!==s&&(d.textContent=s),i.title=t.texto,i.setAttribute(`aria-label`,t.texto+` `+(s===`✓`?`Listo`:s)+(l?` en vista previa`:``))})}yd.forEach((e,t)=>{e.onclick=()=>{let e=xd[t];if(!e)return;hd.cerrar();let n=ut(Y.board).pueblos[0],r=e.id===`plaza`&&e.actual<e.meta,i=r&&n?n.casas:e.celdas;i.length&&!Z&&(e.doble||e.id===`comarcas`?$.map():$.encuadrarObjetivo(i[0]),Q.destacar(i,3400)),od(e.actual===e.meta?`Listo · Colocá otra ficha`:r&&(n?.casas.length??0)<e.meta?`Juntá 5 Casas para la Plaza.`:e.texto,2700)}});function wd(){let{puntos:e}=Y;q(`intro`).hidden=Y.porObjetivos||Y.moves!==0||!!Z||$.currentView!==`map`,fd.actualizar(Y,Fu,Y.porObjetivos||$u.matches||!!Y.moves||!!Z,$u.matches||Y.porObjetivos),q(`score`).innerHTML=Au?`<b>Ejemplo</b><small>Sin guardar</small>`:nn(`star`)+`<b>`+e+`</b>`,J(`score`).title=`Ver puntaje`,J(`score`).setAttribute(`aria-label`,(Au?`Ejemplo sin guardar · `:``)+e+` puntos · Ver puntaje`),J(`left`).setAttribute(`aria-label`,`Mi mapa · `+(Y.porObjetivos?`Por objetivos`:`Modo libre`)+` · Fichas ilimitadas`)}function Td(e=`objetivo`,t){hd.cerrar(),e===`objetivo`&&(t!==void 0&&t<3&&(Mu=t),md=void 0,gd());let n=Wu.open?Wu.dataset.seccion:void 0;Wu.close(),gc({foto:Dd,ampliar:Od,partida:Y,zona:Fu,imagen:ud,localizar:dd,record:ku,ruta:Mu,abrirRuta:t,metas:Y.moves&&fd.metas.length?fd.metas:Rs(Y),volverMenu:n?()=>{Gu.close(),_f(n===`ayuda`?`ayuda`:`principal`)}:void 0,editando:!!Z&&(`sector`in Z||!Z.premio),mostrarHueco:({pieza:e,celda:t,completa:n,vecinas:r,giroDeReto:i,rumbo:a})=>{if(n){X=e;let n=i??a;n!==void 0&&zu.restaurar(e,{rumbo:n,rot:0}),$d(t);let o=Y.calcular(t,e,n);Q.destacar(o?.distancias[0]?.celdas??o?.recorrido??[t,...r],3200)}else Z&&Zd(),Q.destacar([...r,t],4400),od(`Reservá el hueco para `+H[e],3400);$.encuadrarObjetivo(t)},previa:Z&&`kind`in Z?Z.premio:null,elegir:e=>{Mu=e}},e)}var Ed;function Dd(){let e=Y.nombres.size&&wn(Y.board,`lago`)[0],t=e?Y.lago(e)?.nombre:``,n=[Fu,Pu,Iu,t].join(`/`);if(Ed?.mapa===Y.board&&Ed.ambiente===n)return Ed.foto;let r=Q.postal(t||wu,Y.puntos+` puntos · `+(Pu?`Invierno`:Fu===`lacar`?`Otoño`:`Verano`),Y.fin||Y.infinito,Y.estrellas);return Ed={mapa:Y.board,ambiente:n,foto:r},r}function Od(){Z&&Zd();let e=q(`guardar`),t=q(`postal`);t.src=e.href=Dd(),e.download=wu.replace(/\s+/g,`-`)+`-`+Y.puntos+`.jpg`}function kd(){let e=new Set,t=new Map,n=new Map,r=Y.abiertos.filter(r=>{let i=Y.calcular(r,X,Bu(X).rumbo);if(i){let a=i.impedida?Fe(Y,r,X,i.giro)===void 0?-1:0:i.puntos;n.set(V(r),a),!i.impedida&&i.caminos&&t.set(V(r),i.caminos),i.cierre&&e.add(V(r))}return!!i});Q.opciones(r,n,w(Y.patron(X))||Y.estricto&&X===`lago`?Ne(X,Y.patron(X)):void 0,e,t,Y.porObjetivos)}function Ad(e,t){return`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-width="3.6">`+Yt(e,t).map(e=>{let t=e*Math.PI/3,n=12+10*Math.cos(t),r=12-10*Math.sin(t);return`<path d="M12 12L`+n+` `+r+`"/>`}).join(``)+`<circle cx="12" cy="12" r="`+(e===`acceso`?4.6:2.4)+`" stroke="none" fill="currentColor"/></svg>`}var jd=ks(q(`opcionesPlaza`),e=>{Z&&`kind`in Z&&Z.kind===`soto`&&Z.design!==e&&(Z.design=e,Z.premio&&Lu.set(`soto`,e),In.play(`rotate`),Xd())});function Md(e){return e===`soto`&&Z&&`kind`in Z&&Z.kind===e&&Z.premio?Z.design:Ru(e)}var Nd=[`Glorieta`,`Cívico`,`Lanín`,`Capilla`,`Estanque`,`Estación`,`Pabellón`,`Reloj`,`Jardín`,`Salón`,`Galería`,`Juegos`,`Cancha`,`Escuela`];function Pd(e){return Y.infinito?y(He(e).map(e=>Y.board.get(e)),Y.board):void 0}function Fd(){if(!Y.infinito||!Y.mano.includes(`pradera`))return;let e=!1;for(let t of Y.abiertos){let n=Pd(t);if(n?.agua.length)return`ribera`;n&&(e=!0)}if(e)return`empalme`}function Id(e,t){if(!Y.infinito)return``;let n=He(e).map(e=>Y.board.get(e)),{ocupados:r,agua:i,caminos:a}=re(n);if(r<3)return``;if(y(n,Y.board))return Ld();let o=Oe(Y,e,t,zu);return o?`Probá `+(nd.get(o.tipo)?.querySelector(`span`)?.textContent||H[o.tipo])+(o.girar?` y girá`:``):r<6?``:i.length?`Esperá un Lago abierto`:a.length===1?`Buscá un acceso`:a.length===2?a[1]-a[0]===3?`Buscá una recta`:`Buscá una curva`:a.length?`Buscá un cruce`:`Buscá una ficha sin salidas`}function Ld(){let e=Fd();return e===`ribera`?`Probá con Ribera`:e?`Probá con Empalme`:`Esperá una Pradera`}var Rd=J(`reserva`);Rd.querySelector(`i`).innerHTML=Nn;function zd(){if(Rd.hidden=!Y.infinito||!!Z||Y.fin,Rd.hidden)return;let e=Y.reserva,t=Rd.querySelector(`canvas`);t.hidden=!e,Rd.querySelector(`i`).hidden=!!e;let n=e&&!Y.puedeRecuperar(),r=e&&Y.mano.length===3,i=e&&Y.mano.includes(e.pieza),a=e?n?`Soltar`:r&&!i?`Cambiar`:`Usar`:`Guardar`,o=i?e.pieza:X,s=e?.patron===`deshielo`?`Deshielo`:H[e?.pieza??o],c=Y.patron(o)===`deshielo`?`Deshielo`:H[o];if(Rd.querySelector(`span`).textContent=a,Rd.title=e?n?s+` no disponible · Soltar reserva`:i?`Usar `+s+` de la reserva · La de la mano queda guardada`:r?`Recuperar `+s+` y guardar `+c:`Recuperar `+s:`Guardar `+c+` para después`,Rd.setAttribute(`aria-label`,Rd.title),Rd.classList.toggle(`ocupada`,!!e),Rd.classList.toggle(`espera`,!!n),!e)return;let l=[Fu,e.pieza,e.patron,e.rumbo,e.rot,e.design,e.semillaCasas].join(`/`);t.dataset.llave!==l&&(yr(t,e.pieza,Fu,e.patron,e.rumbo??ve(e.patron),e.rot,e.design,e.semillaCasas),t.dataset.llave=l)}Rd.onclick=()=>{if(Z||Y.fin)return;let e=Y.reserva,t=e&&Y.mano.includes(e.pieza)?e.pieza:X,{rumbo:n,rot:r}=Bu(t),i=Ru(t),a=e&&!Y.puedeRecuperar();(e?a?Y.descartarReserva():Y.recuperar(t,i,n,r):Y.reservar(t,i,n,r))&&(X=Y.recuperada?.pieza??(Y.mano.includes(X)?X:Y.mano[0]),Gd(),Zd(),sd(),In.play(`tap`),a?od(`Reserva liberada · Podés deshacer`):e&&Y.reserva&&e.pieza!==t&&od(H[e.pieza]+` en mano · `+H[t]+` en reserva`,1450))};function Bd(){!Y.fin&&!Y.mano.includes(X)&&(X=Y.mano[0]);let e=q(`pieces`);lf();for(let e of Y.mano){let t=nd.get(e),n=Y.patron(e),{rumbo:r,rot:i}=Bu(e),a=r??ve(n),o=Md(e);if(e===`soto`){let n=t.querySelector(`span`),r=Be[o];n.textContent=Z&&`kind`in Z&&Z.kind===e?!$u.matches&&r.length<=13?r:Nd[o]:H[e],n.style.fontSize=$u.matches?`clamp(11px, var(--card) / 5.8, 14px)`:`min(16px, var(--card) / 6.9)`}let s=e===`pradera`?Fd():void 0,c=s===`ribera`?`Ribera`:s===`empalme`?`Empalme`:``;e===`monte`&&(t.querySelector(`span`).textContent=n===`deshielo`?`Deshielo`:H[e]),e===`pradera`&&(t.querySelector(`span`).textContent=c||H[e]);let l=e===`pueblo`?Y.semillaCasas():void 0,u=[Fu,n,s,a,i,o,l].join(`-`),d=t.querySelector(`canvas`);if(t.dataset.llave!==u){t.dispatchEvent(new Event(`actualizar`)),yr(d,e,Fu,s??n,a,s?0:i,o,l),t.dataset.llave=u,t.dataset.miniatura=d.toDataURL();let r=s===`ribera`?`Ribera · Une agua y camino`:s===`empalme`?`Empalme rural`:Ae(e,n);e===`bosque`&&(t.querySelector(`span`).textContent=o<=5?Qn(o):`Mixto`);let c=e===`bosque`?Qn(o):e===`soto`?Be[o]:``;t.setAttribute(`aria-label`,H[e]+(c?` · `+c:``)+(r?` · `+r:n===`libre`?` · Sin salidas`:``)),t.title=t.getAttribute(`aria-label`)}let f=t.querySelector(`i`);f.hidden=!s&&!w(n),f.hidden||(f.dataset.red=s===`ribera`?`agua`:Ne(e,n),f.dataset.dibujo!==u&&(f.innerHTML=s===`ribera`?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M3 16q2 3 5 0t5 0 6 0M3 20q2 3 5 0t5 0 6 0"/><path d="M2 12q10-16 20 0M6 8v4m12-4v4" stroke="#ffe39a"/></svg>`:Ad(s?`cruce`:n,a),f.dataset.dibujo=u))}e.dataset.actual!==Y.mano.join(`-`)&&(e.replaceChildren(...Y.mano.map(e=>nd.get(e))),e.dataset.actual=Y.mano.join(`-`));for(let[e,t]of nd)t.setAttribute(`aria-pressed`,String(e===X)),t.title=t.getAttribute(`aria-label`)+(e===X&&!$u.matches?` · Tocá de nuevo para girar`:``),t.classList.toggle(`nueva`,Y.nuevas.includes(e))}var Vd=q(`game`),Hd,Ud,Wd=!1;function Gd(){Hd=Ud=void 0,Wd=!1,delete Vd.dataset.cursor,delete Vd.dataset.vista,Q.quitarFoco()}function Kd(e){if(!Hd||!Wd&&Ud?.visible)return;if(Uu||$.enPaseo||Y.fin||Z||Wu.open||Gu.open)return Gd();if($.busy)return;let{arrastre:t}=Hd;if(Wd){Wd=!1;let n=Q.pick(Hd),r=n?.cell,i=r&&lt(Y.board.get(r)?.def),a=!!i,o=r&&!a&&!!Y.calcular(r,X,Bu(X).rumbo);if(!r||!o&&(!a||t)){t&&(t.hidden=!1),Gd();return}let s=V(r)+`/`+(i??X)+`/`+(n?.casa?.sector??``);if(Vd.dataset.cursor=o?`colocar`:i&&Ke(i)>1?`editar`:`mirar`,Ud?.clave===s){if(Ud.visible)return}else Q.quitarFoco(),a&&delete Vd.dataset.vista,t&&(t.hidden=!1),Ud={clave:s,cell:r,tipo:i??X,casa:n?.casa,ocupada:a,desde:e,visible:!1}}if(!Ud||e-Ud.desde<(Ud.ocupada?135:t?20:48))return;let{cell:n,tipo:r,ocupada:i}=Ud;if(i)Q.mirar(n,r,void 0,void 0,Ud.casa);else{let e=Y.calcular(n,r,Bu(r).rumbo);if(!e)return Gd();Vd.dataset.vista=`true`;let i=Y.preview(n,r,Ru(r,n),Bu(r).rumbo,Bu(r).rot);Q.mirar(n,r,i,e,void 0,Jd(n,r,e,i)),t&&(t.hidden=!0)}Ud.visible=!0}function qd(e,t){if(e.pointerType!==`mouse`||!t&&e.buttons)return Gd();Hd={x:e.clientX,y:e.clientY,arrastre:t},Wd=!0}Vd.addEventListener(`pointermove`,e=>qd(e));for(let e of[`pointerleave`,`pointercancel`,`wheel`])Vd.addEventListener(e,Gd);window.addEventListener(`blur`,Gd),window.addEventListener(`keydown`,e=>{/^[123rg]$/i.test(e.key)||Gd()}),document.addEventListener(`visibilitychange`,Gd);function Jd(e,t,n,r){if(!Y.actualizada)return``;if(n.impedida){let r=Fe(Y,e,t,n.giro),i=n.aguaCortada&&n.viaCortada?`agua y camino`:n.aguaCortada?`el arroyo`:`el camino`;return r===void 0?Id(e,t)||(n.anillo?`Cerrá el arroyo con un lago`:n.aguaCortada&&n.viaCortada?`El agua y el camino se cruzan`:n.aguaCortada?`Acá se corta el arroyo`:`Acá se corta el camino`):Y.calcular(e,t,r)?.encajes?`Girá para unir `+i:`Girá para dejar paso`}if(Y.porObjetivos&&vd()<12)return n.cierre?n.cierre.agua.length?`Ribera · Agua y camino`:`Empalme rural`:n.servicios?n.servicios===1?`Casa conectada`:n.servicios+` conectadas`:n.desembocaduras?`Desembocadura`:``;if(n.distancias.length)return Mt[n.distancias[0].tipo].titulo+` ✓`;if(n.cierre)return n.cierre.agua.length?`Ribera · Agua y camino`:`Empalme rural`;if(n.hitos.length)return n.hitos[0].titulo+` ✓`;if(n.estrenos.length)return a[n.estrenos[0]].titulo+` ✓`;if(n.pedidos.length)return n.pedidos.length===1?`Pedido ✓`:n.pedidos.length+` pedidos ✓`;if(n.reto&&Y.reto)return Y.reto.titulo+` ✓`;if(n.recorrido&&Y.reto&&n.recorrido.length>Y.reto.cantidad)return Y.reto.titulo+` · `+n.recorrido.length+`/`+Y.reto.meta;if(n.medidas)for(let e of Kt){let t=n.medidas[e].cantidad;if(t>Y.distancias[e].cantidad)return Mt[e].titulo+` · `+(t===5?`Falta el otro caserío`:t+`/5`)}if(n.desembocaduras&&Y.estricto)return`Desembocadura`;if(n.patron===`deshielo`)return`Deshielo`;if(n.patron===`vertiente`)return t===`bosque`?`Naciente`:`Poza con arroyo`;let i=n.bloqueados.find(e=>!Y.logros[e]),o=On(n.patron);if(o>1&&(i!==void 0||n.cortes))for(let r=0;r<o;r++){if(r===n.giro)continue;let i=Y.calcular(e,t,r);if(i?.nuevos||i?.pedidos.length)return`Girá para `+(i.nuevos?a[i.estrenos[0]].titulo:`el pedido`)}if(i===1)return`Faltan calles a la Plaza`;if(i===2)return`Falta calle al Muelle`;if(i!==void 0)return`Corte en el trío`;if(Y.infinito&&t===`pueblo`){let t=sn(r,e);if(t)return t}if(n.puente)return`Enlace doble`;if(n.avanceMapa&&t!==`soto`){let{zona:e,total:t,meta:r}=n.avanceMapa;return hn[e]+` · `+t+`/`+r}return Y.infinito&&t===`lago`&&n.tamano>1?`Lago · `+n.tamano+` fichas`:t===`pueblo`&&n.paisaje?`Barrio · +`+n.paisaje+` pts`:n.patron===`acceso`&&!n.servicios?`Calle al patio`:n.servicios&&!n.cortes?n.servicios===1?`Casa conectada`:n.servicios+` conectadas`:t===`soto`?``:Vs(Y,t)}function Yd({cell:e,kind:t,design:n,premio:i}){let o=i?Y.preview(e,t,n,Bu(t).rumbo,Bu(t).rot):Y.previewDesign(e,n),s=o.get(e);i&&!Y.bloqueada(i)&&Cd(o),Q.sync(o,Fu,[],e),Q.propuesta=i??void 0;let l=t===`monte`,u=t===`soto`?r(Y.board,Y.seed,e):void 0;u&&jd.mostrar(u,n,Fu);let d=u?.modelos,f=d?d.length:l?6:Ke(t),p=d?d.indexOf(n):l?at(s.def.id,n).familia:n%f;q(`perfil`).textContent=d?`Diseño `+(p+1)+`/`+f:Q.nombre(e);let m=J(`reroll`);m.hidden=f===1,m.title=`Otro diseño de `+(i?.patron===`ribera`?`Ribera`:H[t])+` · `+(p+1)+` de `+f,m.setAttribute(`aria-label`,m.title+` · `+Q.nombre(e)),m.title+=` (V)`;let h=J(`cota`);if(h.hidden=!l,l){let e=Math.floor(n/6),t=zn(s,o),r=[`Auto`,`Baja`,`Media`,`Alta`];q(`alturaCerro`).textContent=r[e],h.title=`Cambiar altura · `+(e?r[e]:`Automática (`+r[t].toLowerCase()+`)`),h.setAttribute(`aria-label`,h.title),h.dataset.nivel=String(t)}if(!i){J(`accept`).disabled=o===Y.board;let n=Y.infinito&&t===`lago`&&Y.lago(e);if(n&&n.total>=6){q(`delta`).hidden=!0,Qu.hidden=!1,Qu.textContent=n.nombre?`Renombrar`:`Poner nombre`;return}q(`delta`).innerHTML=`<b>Diseño</b><small>Sin costo</small>`,$u.matches&&t===`soto`&&(q(`delta`).textContent=`Sin costo`),$u.matches&&(t===`pueblo`||t===`bosque`)&&(q(`delta`).textContent=Q.nombre(e)+` · Sin costo`);return}Q.destacar(i.impedida?[]:be(o,e,i),0);let _=!i.impedida&&Y.infinito?c(Y.board,o,e):void 0;Q.precaucion=_?.cell;let v=_?_.resoluble?`Hueco para `+_.tipo:_.tipo===`Ribera`?`Hueco difícil · agua y camino`:`Hueco difícil · calles juntas`:Jd(e,t,i,o);Hu.classList.toggle(`sugerido`,v.startsWith(`Girá`)),i.reto&&q(`recetas`).querySelector(`.retoPaisaje`)?.classList.add(`lista`);for(let e of i.estrenos)q(`recetas`).children[e%3]?.classList.add(`lista`);for(let e of i.pedidos)q(`recetas`).children[e.ruta]?.classList.add(`lista`);if((Y.moves||$u.matches)&&kd(),i.impedida){let e=J(`accept`);e.disabled=!0,e.title=v,e.setAttribute(`aria-label`,`No encaja · `+v),q(`accion`).textContent=`No encaja`,q(`delta`).textContent=v;return}if($u.matches){let r=!_&&i.patron===`ribera`?Q.nombre(e):As(i,v)||(t===`bosque`?Qn(n):``);q(`delta`).hidden=!r,q(`delta`).textContent=r,q(`ganancia`).textContent=`+`+i.puntos+` pts`,J(`accept`).setAttribute(`aria-label`,`Colocar `+(i.cierre?Q.nombre(e):H[t])+` · `+i.puntos+` puntos`);return}let y=[...new Set(i.esquinas)].map(e=>a[e].titulo).join(` + `),b=i.cumplidos[0]??i.progreso[0],x=Y.porObjetivos||b===void 0?``:g[b].titulo+` `+i.regiones[b].cantidad+`/`+g[b].meta,S=i.extra?ju(i.extra):i.cortes?i.cortes===1?`1 corte`:i.cortes+` cortes`:i.cumplidos.length>1?i.cumplidos.length+` regiones`:i.cumplidos.length===1?g[i.cumplidos[0]].titulo+` ✓`:i.encajes>1?i.encajes+` enlaces`:i.fusion?`Fusión`:x||(i.encajes?`Encaje`:i.paisaje?`Paisaje`:i.esquinas.length>1?i.esquinas.length+` tríos`:y||Fs(s,o)||(i.iguales?i.iguales+(i.iguales===1?` unión`:` uniones`):H[t])),C=v?v+(i.extra?` · `+ju(i.extra):``):S;q(`delta`).innerHTML=`<b>+`+i.puntos+` pts</b><small>`+C+`</small>`}Qu.onclick=()=>{if(!Z||!(`kind`in Z)||Z.premio)return;let e=Y.lago(Z.cell);if(!e||e.total<6)return;$.frenar();let t=Ye(`lago`,e.total);q(`tamLago`).textContent=e.total+` fichas · `+t.titulo+` a las `+t.meta,Zu.value=e.nombre,Zu.oninput=()=>{let t=Zu.value.trim();J(`guardarNombre`).textContent=!t&&e.nombre?`Quitar nombre`:`Guardar`,J(`guardarNombre`).disabled=t===e.nombre},Zu.dispatchEvent(new Event(`input`)),Xu.showModal(),Zu.select()},J(`cancelarNombre`).onclick=()=>Xu.close(),q(`formLago`).onsubmit=e=>{e.preventDefault(),Z&&`kind`in Z&&!Z.premio&&Y.nombrar(Z.cell,Zu.value)&&(Xu.close(),In.play(`place`),Zd(),sd())};function Xd(){Qu.hidden=!0,Z&&`kind`in Z&&Z.kind===`soto`||jd.ocultar(),md&&Y.board!==md.mapa&&(md=void 0),(Z||!md)&&hd.cerrar(),Q.invierno=Pu,Bd(),wd(),Cd();for(let e of q(`recetas`).querySelectorAll(`.lista`))e.classList.remove(`lista`);Hu.classList.remove(`sugerido`);let e=Z&&`sector`in Z?Z:null;qu.hidden=!!Z;let t=Z&&`kind`in Z&&!Z.premio;q(`pieces`).hidden=Y.fin||!!e||!!t||$u.matches&&!!Z,q(`bandeja`).hidden=q(`pieces`).hidden,zd(),q(`result`).hidden=!Y.fin,q(`preview`).hidden=!Z,q(`preview`).classList.toggle(`altura`,!!e),q(`preview`).classList.toggle(`impedida`,!!(Z&&`premio`in Z&&Z.premio?.impedida)),q(`dock`).classList.toggle(`editando`,!!Z);let n=Z&&`kind`in Z&&Z.premio?`Colocar`:`Aplicar`;q(`accion`).textContent=n,q(`ganancia`).textContent=``,J(`accept`).setAttribute(`aria-label`,n),J(`accept`).title=n;for(let t of[`lower`,`higher`,`count`,`inspect`])q(t).hidden=!e;if(q(`delta`).hidden=!!e,J(`accept`).disabled=!1,J(`undo`).disabled=!Y.canUndo,J(`redo`).disabled=!Y.canRedo,e){let{cell:t,sector:n,pisos:r,inicial:i}=e;q(`giro`).hidden=q(`reroll`).hidden=q(`cota`).hidden=!0;let a=e.nombre+` · `+r+(r===1?` piso`:` pisos`);q(`count`).textContent=$u.matches?a:String(r),q(`count`).title=a,J(`lower`).disabled=r<=1,J(`higher`).disabled=r>=4,J(`accept`).disabled=r===i,Q.sync(Y.previewFloor(t,n,r),Fu,[],t,n)}else Z&&`kind`in Z?Yd(Z):(Q.sync(Y.board,Fu),ad={...Q.servicios},!Uu&&!Y.fin&&kd());gd(),Gd()}function Zd(e){zu.clear(),Lu.clear();for(let e of Y.mano){let t=Y.fichaRecuperada(e);t&&(Lu.set(e,t.design),zu.restaurar(e,t))}e&&(X=e.pieza,Lu.set(X,e.design),zu.restaurar(X,e.giro)),Z=null,od(``),Xd()}function Qd(e){if(!Y.fin&&Y.mano.includes(e)){if(hd.cerrar(),Gd(),X=e,In.play(`tap`),od(``),Z&&`kind`in Z&&!Z.premio&&Zd(),Z&&`kind`in Z){let t=Y.calcular(Z.cell,e,Bu(e).rumbo);Z=t?{cell:Z.cell,kind:e,design:Ru(e,Z.cell),premio:t}:null,Xd()}else Z||(Bd(),zd(),kd());!Z&&e===`pradera`&&Fd()&&od(`Buscá el aro azul`)}}function $d(e){let t=Y.calcular(e,X,Bu(X).rumbo);if(t)od(``),Z={cell:e,kind:X,design:Ru(X,e),premio:t},In.play(`tap`),Xd();else{In.play(`no`);let t=Id(e,X);if(t)return od(t);od(X===`faro`?`Buscá una orilla libre`:X===`linde`?`Elegí un lago sin muelle`:X===`soto`?`Junto a las casas`:`Elegí un + del borde`)}}function ef(e){Z={nombre:wt(e),cell:e.cell,sector:e.sector,inicial:e.pisos,pisos:e.pisos,esquina:e.esquina},od(``),In.play(`tap`),Xd()}function tf(e){if(!Z||!(`sector`in Z))return;let t=Z.pisos+e;t<1||t>4||(Z.pisos=t,In.play(`tap`),Xd())}function nf(){if(!Z)return;if(`sector`in Z){Y.setFloor(Z.cell,Z.sector,Z.pisos)&&(In.play(`place`),sd()),Zd();return}let{cell:e,kind:t,design:n,premio:r}=Z;if(!r){Y.setDesign(e,n)&&(In.play(`place`),sd()),Zd();return}if(Y.bloqueada(r))return;let i=ad,a=Y.reto,o=Nu,s=vd(),c=xd,l=Bu(t);if(!Y.place(e,t,n,l.rumbo,l.rot))return Zd();$u.matches&&Vu.set(Y.board,{pieza:t,design:t===`monte`?Zt(Y.seed,e,n):n,giro:l}),X=Y.recuperada?.pieza??Y.mano[0]??`pueblo`,Zd(),sd(),$.ajustar(),Q.onda(e,t);let u=vd()>s;if(u){Q.celebrar([e]);let t=Y.avanceObjetivos?.ganados?.at(-1),n=c.findIndex(e=>e.id===t),r=vd()===12?_d:yd[n];r&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&r.animate([{backgroundColor:`#ffda8c`},{backgroundColor:getComputedStyle(r).backgroundColor}],{duration:950}),od(`✓ `+(c[n]?.titulo??`Objetivo`)+` · `+vd()+`/12`,1700)}In.play(u||r.reto||r.esquinas.length||r.pedidos.length||r.cumplidos.length||r.hitos.length||r.distancias.length||r.puente?`reward`:`place`);let d=Os(Y,r,e,fd.metas,a);matchMedia(`(prefers-reduced-motion: reduce)`).matches||q(`score`).animate([{transform:`scale(1.22)`},{transform:`scale(1)`}],{duration:370});let f=Y.cuencas&&Kt.find(e=>Y.board.cells.size===Mt[e].desde&&!Y.distancias[e].completo),p=ad.ferris.length&&!i.ferris.length?`Ferri del lago`:ad.caminos.length&&!i.caminos.length?`Colectivo entre pueblos`:ad.repartos.length&&!i.repartos.length?`Reparto del mercado`:``;if(!u||Y.nuevas.length){if(!d&&!Y.nuevas.length&&p&&Mn)return od(p,2200);if(f&&id&&od(`Recorrido · `+Mt[f].titulo,2300),d){Q.celebrar(d.celdas),d.siguiente?(d.siguiente.r<3&&(Mu=d.siguiente.r),md={mapa:Y.board,ruta:d.siguiente.r},gd()):d.reto?(md={mapa:Y.board,ruta:3},gd()):r.estrenos.length&&(Mu=r.estrenos[0]%3);let e=Nu===o?Y.nuevas.length?`Nueva ficha · `+Y.nuevas.map(e=>H[e]).join(` y `):r.hitos.some(e=>e.zona===`lago`&&e.meta===6)?`Nombrá el lago`:r.reto&&a&&d.nombres.length===1?`+`+Vt(a)+` pts`:`+`+r.puntos+` pts`+(r.extra?` · `+ju(r.extra):``):Nu===7?`Invierno`:`Sello de `+F.find((e,t)=>(Nu^o)&1<<t),t=($.area.top+$.area.bottom)*.5,n=d.celdas.reduce((e,t)=>e+$.project(Vn(t)).y,0)/d.celdas.length;hd.mostrar(d,e,n<t,id)}else id&&Y.reto&&Y.reto.desde!==a?.desde&&!Y.nuevas.length?(md={mapa:Y.board,ruta:3},gd(),hd.presentar(Y.reto)):Y.nuevas.length?od(`Nueva ficha · `+Y.nuevas.map(e=>H[e]).join(` y `)):r.extra&&od(ju(r.extra))}}function rf(){if(Z)return Zd();let e=$u.matches?Vu.get(Y.board):void 0;Y.undo()&&(X=Y.recuperada?.pieza??Y.mano[0],In.play(`undo`),Zd(e),Y.moves||$.map(),sd())}function af(){$.frenar(),Wu.close(),Gu.close(),hd.cerrar(),Gd(),Z=null,od(``),Ju.hidden=!0,J(`show`).hidden=!0,Tu=!1,cancelAnimationFrame(Du),Eu()}function of(){Wu.close(),Gu.close(),Y=Y.porObjetivos?Pt.objetivos(Y.seed):Pt.infinita(Y.seed,Y.reparto),Mu=0,X=Y.mano[0],Zd(),sd(),$.map(),In.play(`rotate`)}function sf(e,t){let n,r,i=!1,a=(e,a)=>{if(!n||e.pointerId!==n.pointer)return;let o=n;if(n=void 0,!r)return;r.remove(),r=void 0,i=!0;let s=a?null:document.elementFromPoint(e.clientX,e.clientY);if(s&&Rd.contains(s)&&!Rd.hidden&&(!Y.reserva||Y.mano.length===3&&Y.puedeRecuperar()&&(Y.reserva.pieza===t||!Y.mano.includes(Y.reserva.pieza)))){Rd.click();return}let c=s===Vd?Q.pick({x:e.clientX,y:e.clientY}):null;c&&(!$u.matches||c.marcada)&&Y.calcular(c.cell,t)?$d(c.cell):(X=o.prev,Z=o.plan,Xd())};e.onpointerdown=t=>{t.isPrimary&&t.button===0&&!Y.fin&&(i=!1,n={pointer:t.pointerId,x:t.clientX,y:t.clientY,prev:X,plan:Z},e.setPointerCapture(t.pointerId))},e.onpointermove=i=>{if(!n||n.pointer!==i.pointerId)return;let a=i.clientX,o=i.clientY;if(!r){if(Math.hypot(a-n.x,o-n.y)<10)return;Z&&(Z=null,Xd()),Qd(t),od(``),r=document.createElement(`img`),r.className=`volando`,r.src=e.dataset.miniatura??td.get(t),r.alt=``,document.body.append(r)}i.pointerType===`mouse`&&qd(i,r),r.style.transform=`translate(`+a+`px,`+o+`px) translate(-50%,-106%)`},e.onpointerup=e=>a(e,!1),e.onpointercancel=e.onlostpointercapture=e=>a(e,!0),document.addEventListener(`pointerdown`,t=>{if(n&&t.pointerId!==n.pointer){let r=n.pointer;e.hasPointerCapture(r)&&e.releasePointerCapture(r),i=!0,t.pointerType===`touch`&&(t.preventDefault(),t.stopPropagation())}},!0),e.onclick=e=>{i&&e.detail!==0||(t===X&&!$u.matches?uf(e.shiftKey?-1:1):Qd(t))}}for(let e of Object.keys(H)){let t=document.createElement(`canvas`);yr(t,e,Fu),td.set(e,t.toDataURL());let n=document.createElement(`button`);n.id=e,n.append(t);let r=document.createElement(`span`);r.textContent=H[e],n.append(r);let i=document.createElement(`i`);i.className=`traza`,i.setAttribute(`aria-hidden`,`true`),i.hidden=!0,n.append(i),n.dataset.llave=Fu+`-`,wr(n,t,e,()=>Fu,()=>e===`pradera`?Fd()??Y.patron(e):Y.patron(e),()=>Bu(e).rumbo,()=>Bu(e).rot,()=>Md(e),()=>e===`pueblo`?Y.semillaCasas():void 0),sf(n,e),nd.set(e,n)}for(let e of Ku)J(e).innerHTML=Cu[e],J(e).onclick=()=>{In.play(`tap`),$[e]()};for(let[e,t]of Object.entries({menu:nn(`menu`),undo:nn(`undo`),lower:nn(`minus`),higher:nn(`plus`),cancel:nn(`close`),accept:nn(`check`)+`<span class="soloMovil" id="accion"></span><span class="soloMovil" id="ganancia"></span>`,reroll:nn(`dice`)+`<span id="perfil"></span>`,close:nn(`close`),volver:nn(`close`),inspect:Cu.inspect,light:Cu.tarde,hide:Cu.hide,show:Cu.hide,redo:nn(`undo`)+`Rehacer`}))J(e).innerHTML=t;for(let e of Array.from(document.querySelectorAll(`button[aria-label]`)))e.title=e.getAttribute(`aria-label`);J(`light`).onclick=()=>{Iu=Iu===`tarde`?`noche`:Iu===`noche`?`dia`:`tarde`,J(`light`).innerHTML=Cu[Iu],document.body.dataset.light=Iu,Q.setLight(Iu),In.play(`rotate`)},J(`undo`).onclick=rf,J(`redo`).onclick=()=>{Y.redo()&&(sd(),Zd(),In.play(`place`),$.ajustar()),Wu.close()},J(`lower`).onclick=()=>tf(-1),J(`higher`).onclick=()=>tf(1),J(`inspect`).onclick=()=>Q.zoomCasa();function cf(e,t=1){if(!(!Z||!(`kind`in Z)||Ke(Z.kind)<2||e&&Z.kind!==`monte`)){if(Z.kind===`soto`){let e=r(Y.board,Y.seed,Z.cell).modelos;Z.design=e[(e.indexOf(Z.design)+t+e.length)%e.length]}else Z.design=e?Gt(Z.design):jt(Z.kind,Z.design,t);Z.premio&&Lu.set(Z.kind,Z.kind===`monte`?Zt(Y.seed,Z.cell,Z.design):Z.design),In.play(`rotate`),Xd()}}J(`reroll`).onclick=e=>cf(!1,e.shiftKey?-1:1);function lf(){if(Hu.hidden=Y.fin||!(!Z||`kind`in Z&&Z.premio),Hu.hidden)return;if(!Z&&$u.matches)Hu.parentElement!==qu&&qu.append(Hu);else{let e=q(Z?`cota`:`hide`);Hu.nextElementSibling!==e&&e.before(Hu)}let e=Z&&`kind`in Z?Z.premio:null,{pasos:t,indice:n}=zu.leer(Y,X,e?.giro);if(e?.cierre){Hu.setAttribute(`aria-label`,`Cambiar diseño conservando las conexiones`),Hu.title=`Cambiar diseño (R)`,Hu.classList.add(`encaja`);return}let r=Ae(X,Y.patron(X))||H[X],i=n<0?`Sin borde mixto`:n+1+` de `+t,a=`Girar ficha · `+r+` · `+i;Hu.setAttribute(`aria-label`,a),Hu.title=a+` (R / Shift + R)`,Hu.classList.toggle(`encaja`,!!e?.encajes&&!e.cortes),q(`marcaGiro`).setAttribute(`transform`,`rotate(`+-60*Math.max(0,n)+` 12 12)`)}function uf(e=1){if(Y.fin||Uu||Wu.open||Gu.open||Z&&(!(`kind`in Z)||!Z.premio))return;let t=Hd,n=Z&&`kind`in Z?Z:null;if(n?.premio?.cierre)return cf(!1,e);let r=X===`pueblo`&&Y.estricto&&w(Y.patron(X)),i=n?.premio&&(r||n.premio.impedida)?Fe(Y,n.cell,X,n.premio.giro,e):void 0;if(r&&n?.premio&&!n.premio.impedida&&i===void 0)cf(!1,e),od(`La calle se conserva`,1400);else if(i===void 0?zu.girar(Y,X,e,n?.premio?.giro):zu.restaurar(X,{rumbo:i,rot:0}),In.play(`rotate`),od(``),n?(n.premio=Y.calcular(n.cell,X,Bu(X).rumbo),Xd()):(Gd(),Bd(),zd(),kd(),t&&(t.arrastre&&(t.arrastre.src=nd.get(X).dataset.miniatura),Hd=t,Wd=!0)),!matchMedia(`(prefers-reduced-motion: reduce)`).matches){let t={duration:205,easing:`cubic-bezier(.16,.78,.25,1)`};Hu.querySelector(`svg`).animate([{rotate:60*e+`deg`},{rotate:`0deg`}],t),nd.get(X).querySelector(`canvas`).animate([{rotate:12*e+`deg`,translate:`0 -4px`},{rotate:`0deg`,translate:`0 0`}],t)}}Hu.onclick=e=>uf(e.shiftKey?-1:1),J(`cota`).onclick=()=>cf(!0);var df;q(`dock`).addEventListener(`click`,e=>{$u.matches&&e.detail&&(df&&Ms(df,e)?(e.stopPropagation(),e.preventDefault()):df=e.target.closest(`#accept, #cancel`)?e:void 0)},!0),J(`cancel`).onclick=()=>Zd(),J(`accept`).onclick=nf;function ff(e){Uu=e,Ju.hidden=e,J(`show`).hidden=!e,Zd()}J(`hide`).onclick=()=>ff(!0),J(`show`).onclick=()=>ff(!1);function pf(){J(`sound`).innerHTML=nn(In.active?`audio`:`mute`)+(In.active?`Silenciar`:`Activar sonido`)}J(`sound`).onclick=()=>{In.toggle(),pf()};var mf={principal:`Partida`,visitas:`Mi mapa`,ajustes:`Ajustes`,ayuda:`Cómo jugar`,question:`¿Reiniciar?`},hf={menuAtras:Su(`<path d="M20 12H4m7-7-7 7 7 7"/>`),reinicio:Su(`<path d="M4 10a8 8 0 1 1 1 6M4 4v6h6"/>`),irInicio:Cu.port,left:jn,rules:pd.querySelector(`svg`).outerHTML,ajustar:Su(`<path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>`),como:nn(`help`)};q(`atras`).innerHTML=hf.menuAtras;for(let[e,t]of Object.entries(hf))J(e).insertAdjacentHTML(`afterbegin`,t);function gf(e){Wu.dataset.seccion=e;for(let t of Object.keys(mf))q(t).hidden=t!==e;q(`menuAtras`).hidden=e!==`ajustes`&&e!==`ayuda`,q(`close`).hidden=e===`question`,q(`nombreJuego`).textContent=e===`principal`&&Y.porObjetivos?`Por objetivos`:mf[e],Wu.scrollTop=0,Wu.open&&q(e===`question`?`back`:`nombreJuego`).focus({preventScroll:!0})}function _f(e=`principal`){$.frenar(),hd.cerrar(),yf(),pf(),q(`saved`).textContent=Au?`Este ejemplo no se guarda`:`Guardado local desactivado`,q(`saved`).hidden=Mn&&!Au,q(`reinicio`).hidden=!Y.canUndo&&!Y.canRedo,gf(e),Wu.showModal(),q(`nombreJuego`).focus({preventScroll:!0})}function vf(){q(`vistaGeneral`).hidden=!Y.moves,$o(q(`listaVisitas`),Xo(Y.board,ad),e=>{Wu.close(),Z&&Zd(),$.recorrer(e.celdas),e.celdas.length!==1&&$.enPaseo||Q.destacar(e.celdas),od(e.nombre)}),_f(`visitas`)}J(`left`).onclick=vf,J(`vistaGeneral`).onclick=()=>{Wu.close(),Z&&Zd(),$.map()},J(`avisosMetas`).onclick=()=>{id=!id,An(`sugerencias`,id?`si`:`no`),yf()},J(`menu`).onclick=()=>_f(),J(`close`).onclick=()=>Wu.close(),J(`menuAtras`).onclick=J(`back`).onclick=()=>gf(`principal`),J(`reinicio`).onclick=()=>gf(`question`),J(`reset`).onclick=of,J(`irInicio`).onclick=J(`inicioFinal`).onclick=af,J(`ajustar`).onclick=()=>gf(`ajustes`),J(`como`).onclick=()=>{q(`gestos`).innerHTML=Ln($u.matches),gf(`ayuda`)},J(`practicaMenu`).onclick=()=>Td(`practica`),Wu.oncancel=e=>{Wu.dataset.seccion!==`principal`&&Wu.dataset.seccion!==`visitas`&&(e.preventDefault(),gf(`principal`))};function yf(){J(`avisosMetas`).setAttribute(`aria-checked`,String(id));for(let e of[`bariloche`,`lacar`,`invierno`])J(e).setAttribute(`aria-pressed`,String((Pu?`invierno`:Fu)===e));J(`invierno`).disabled=Nu!==7;let e=F.filter((e,t)=>Nu&1<<t).length;J(`invierno`).innerHTML=Nu===7?`Invierno`:`Invierno<small>`+e+`/3 sellos</small>`}for(let e of[`bariloche`,`lacar`,`invierno`])J(e).onclick=()=>{if(Wu.close(),Pu=e===`invierno`,e!==`invierno`){Fu=e;for(let e of[`bosque`,`monte`,`turbal`,`pradera`]){let t=document.createElement(`canvas`);yr(t,e,Fu),td.set(e,t.toDataURL())}An(`follaje`,e)}An(`estacion`,e),Xd()};J(`score`).onclick=J(`result`).onclick=()=>Td(`puntaje`),J(`rules`).onclick=()=>Td(),J(`volver`).onclick=()=>Gu.close();for(let e of[Wu,Gu])e.onclick=t=>{if(t.target!==e)return;let n=e.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&e.close()};function bf(e){if(Uu||Y.fin||Wu.open||Gu.open)return;let t=Q.pick(e);if(!t){Z?Zd():od(`Elegí un espacio marcado`);return}if(Z&&`sector`in Z){t.casa?.esquina===Z.esquina?tf(1):Zd();return}if(Z&&!Z.premio&&V(t.cell)!==V(Z.cell))return Zd();let n=js($u.matches,!!t.marcada,!!Z&&V(t.cell)===V(Z.cell));if(n!==`conservar`){if(n===`confirmar`)return nf();if(Y.board.get(t.cell)){if(Z)Zd();else if(t.casa)ef(t.casa);else{let e=Y.board.get(t.cell),n=lt(e.def);if(Ke(n)===1)return od(H[n]);Z={cell:t.cell,kind:n,design:$t(e.def),premio:null},od(``),In.play(`tap`),Xd()}}else{if(n===`sin marca`&&!Pd(t.cell))return od(Id(t.cell,X)||`Tocá un + para probar`,1800);$d(t.cell)}}}$.bind(Vd,bf,e=>{if(!$u.matches)return!1;bf(e)}),addEventListener(`keyup`,e=>$.tecla(e.key,!1)),addEventListener(`keydown`,e=>{if(!(!Tu||Wu.open||Gu.open||Xu.open)&&!(e.isComposing||e.target instanceof HTMLElement&&(e.target.isContentEditable||e.target.matches(`input, textarea, select`)))){if(/^[wasd]$/i.test(e.key)){if(e.altKey||e.metaKey||e.ctrlKey)return;e.preventDefault(),e.repeat||$.tecla(e.key,!0)}else if(e.key===`Escape`)$.enPaseo?$.frenar():Uu?ff(!1):Z?Zd():(e.preventDefault(),_f());else if(!Uu&&(e.key===`Enter`&&Z&&(e.target===document.body||e.target===q(`game`)||q(`pieces`).contains(e.target))&&(e.preventDefault(),J(`accept`).click()),e.key.toLowerCase()===`z`&&(e.preventDefault(),e.shiftKey?J(`redo`).click():rf()),!e.metaKey&&!e.ctrlKey)){!e.altKey&&!e.repeat&&(/^[rg]$/i.test(e.key)&&(e.preventDefault(),uf(e.shiftKey?-1:1)),e.key.toLowerCase()===`v`&&cf(!1,e.shiftKey?-1:1),e.key.toLowerCase()===`h`&&cf(!0));let t=Y.mano[Number(e.key)-1];if(t){let e=Hd;Qd(t),e&&!e.arrastre&&!Z&&(Hd=e,Wd=!0)}e.key.toLowerCase()===`f`&&$.map()}}});function xf(){Tu&&(Q.resize(innerWidth,innerHeight),Wd=!!Hd)}addEventListener(`resize`,xf);function Sf(){let e=$u.matches;Q.compacta=e,document.documentElement.classList.toggle(`movil`,e),Vd.setAttribute(`aria-label`,e?`Tablero. Tocá un + o arrastrá una ficha para probarla. Confirmá con Colocar. Mové el mapa con un dedo. Con dos podés acercar, alejar o girar.`:ed);let t=q(`paisaje`);t.hidden=!e;let n=document.querySelector(`header`);e?(n.append(q(`map`)),t.append(q(`port`),q(`home`),q(`light`),q(`hide`))):(n.append(q(`light`)),q(`views`).append(q(`port`),q(`home`),q(`map`)),qu.append(q(`hide`)))}for(let[e,t]of Object.entries({port:`Barrio`,home:`Cordillera`,light:`Luz`,hide:`Ocultar`})){let n=J(e);n.dataset.nombre=t,n.addEventListener(`click`,()=>{Wu.open&&Wu.close()})}$u.addEventListener(`change`,()=>{Sf(),Tu&&(Xd(),xf())}),Sf();function Cf(e,t,n,r=!1){Au=r,q(`score`).classList.toggle(`ejemplo`,r),Eu=t,Tu=!0,Y=e,Ou=n,Y.actualizarReparto(),J(`rules`).innerHTML=hf.rules+(e.porObjetivos?`Tríos y retos`:`Objetivos`),Mu=0,X=Y.recuperada?.pieza??Y.mano[0]??`pueblo`,ku=Number(Pn(Fn(`infinito`)))||0,Uu=!1,md=void 0,Ed=void 0,wf=void 0,Ju.hidden=!1,xf(),Zd(),$.map(),sd(),Du=requestAnimationFrame(Of),q(`game`).focus({preventScroll:!0}),r&&od(`Mi mapa · Elegí un paseo`,3e3)}var wf,Tf=0,Ef=J(`map`),Df=Ef.title;function Of(e){if(Wu.open||Gu.open||Xu.open?$.frenar():$.avanzar(e),Kd(e),Q.frame(e),Yu.actualizar(Y.board,Y.nombres,!Uu&&!Wu.open&&!Gu.open&&!Z&&!Xu.open,Q.marcas),Tf!==Q.fueraDeVista&&(Tf=Q.fueraDeVista,Ef.toggleAttribute(`data-fuera`,Tf>0),Ef.title=Df+(Tf?` · `+Tf+(Tf===1?` opción fuera de vista`:` opciones fuera de vista`):``),Ef.setAttribute(`aria-label`,Ef.title)),wf!==$.currentView){wf=$.currentView;for(let e of Ku)J(e).setAttribute(`aria-pressed`,String(e===wf));q(`intro`).hidden=Y.porObjetivos||Y.moves!==0||!!Z||wf!==`map`}Du=requestAnimationFrame(Of)}export{Cf as mostrarJuego};