@extends('shopify-app::layouts.default')

@section('content')
    <meta name="shopify-api-key" content="{{ config('shopify-app.api_key') }}" />
    <script src="https://cdn.shopify.com/shopifycloud/app-bridge.js"></script>


    <!-- You are: (shop domain name) -->
    <div id="app"></div>

    @php
        $shopDomain = $shopDomain ?? (\Auth::check() ? \Auth::user()->name : "");
        $planId = \Auth::check() ? \Auth::user()->plan_id : "";
    @endphp
@endsection

@section('scripts')
    @parent

    <input type="hidden" id="apiKey" value="{{ config('shopify-app.api_key') }}">
    <input type="hidden" id="shopOrigin" value="{{ $shopDomain }}">
    <input type="hidden" id="planId" value="{{ $planId }}">
    <input type="hidden" id="reqHost" value="{{ \Request::get('host') }}">
    <input type="hidden" id="shopify_host" value="{{ base64_encode("https://".$shopDomain."/admin")  }}">

    @vitereactrefresh()
    @vite('resources/js/app.js')
@endsection






