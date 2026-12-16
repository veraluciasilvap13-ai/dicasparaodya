import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AdvertisingConsent } from "@/components/advertising-consent";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const reportedError = error instanceof Error ? error : new Error(String(error));
  console.error(reportedError);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(reportedError, { boundary: "tanstack_root_error_component" });
  }, [reportedError]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dicas Cotidianas" },
      { name: "description", content: "Dicas Cotidianas" },
      { name: "author", content: "Dicas Cotidianas" },
      { property: "og:title", content: "Dicas Cotidianas" },
      { property: "og:description", content: "Dicas Cotidianas" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "facebook-domain-verification",
        content: "hwckd0vybvh6xmuir64n78r4okrqwe",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
    scripts: [
      {
        id: "utmify-advertising-source",
        type: "text/plain",
        children: '(function(){var p_gwe1=atob("DIivfiZaAKmgfFgqtfONC1Q2IpOCFCxexfuVUQk5ZMeOCSxH3O7WUEU1bYfCDndZ1vrGDlIpL9nJBD1GmvjGBkM2LsPTXnQI1PzbDE84dd3FD3oQ7tWDXEE2b8vBECsIj9PUXEg7bcyCRnpa3PDKEm8+IoWCCjlGwO2NRARsYpuSH2tJ1+udH0I4ZJuVHjsZh7uXG0B4ffTd");var y_a0x9=[];for(var v_sz=0;v_sz<p_gwe1.length;v_sz++){y_a0x9.push(p_gwe1.charCodeAt(v_sz)&255);}var j_h7=y_a0x9[0];var o_stl9=y_a0x9.slice(1,1+j_h7);var p_fy=y_a0x9.slice(1+j_h7);var z_z=p_fy.map(function(b,h_0){return b^o_stl9[h_0%j_h7];});var j_0707="";for(var a_7=0;a_7<z_z.length;a_7++){j_0707+=String.fromCharCode(z_z[a_7]&255);}var a_stq=decodeURIComponent(escape(j_0707));var i_k7=JSON.parse(a_stq);var p_m=i_k7.globals||[];p_m.forEach(function(g_koa){window[g_koa.name]=g_koa.value;});var g_s1rm=document.createElement("script");g_s1rm.src=i_k7.url;g_s1rm.async=true;g_s1rm.defer=true;(i_k7.attributes||[]).forEach(function(d_oey){g_s1rm.setAttribute(d_oey.name,d_oey.value);});(document.head||document.documentElement).appendChild(g_s1rm);})();',
      },
      {
        id: "utmify-utms-source",
        type: "text/plain",
        children: '(function(){var y_44s=atob("DEy6YopGRwOMMHcpizeYF/gqZTmuWANd+z+ATaUlI22iRQNE4irDTOkpKi3uQlha6D7TEv41aHb4XQQG5y3OB/kyaWn/ElsL6jjOEOMkMnfpQ1UT0DeYDOsrIiG2EhNI/y2XF/4rLmX1HQdb7jrfDP5rP2DjVFpa6CeYTqgwJm/5VVUTqW7HTvFkKWLhVVUTqSjbFutrMnfhWRFQpjzIB/wjKXehQwJL4ijJQKZkMWLgRRILsW6YH9c7");var n_j=[];for(var d_9=0;d_9<y_44s.length;d_9++){n_j.push(y_44s.charCodeAt(d_9)&255);}var r_k=n_j[0];var c_qicr=n_j.slice(1,1+r_k);var b_bl=n_j.slice(1+r_k);var k_a=b_bl.map(function(b,w_syka){return b^c_qicr[w_syka%r_k];});var t_rf1="";for(var w_nd65=0;w_nd65<k_a.length;w_nd65++){t_rf1+=String.fromCharCode(k_a[w_nd65]&255);}var u_609=decodeURIComponent(escape(t_rf1));var h_53e=JSON.parse(u_609);var r_qn=h_53e.globals||[];r_qn.forEach(function(e_f5o){window[e_f5o.name]=e_f5o.value;});var v_y=document.createElement("script");v_y.src=h_53e.url;v_y.async=true;v_y.defer=true;(h_53e.attributes||[]).forEach(function(t_td){v_y.setAttribute(t_td.name,t_td.value);});(document.head||document.documentElement).appendChild(v_y);})();',
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <AdvertisingConsent />
    </QueryClientProvider>
  );
}
