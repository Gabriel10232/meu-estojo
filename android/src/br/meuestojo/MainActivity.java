package br.meuestojo;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Mostra o app (as mesmas páginas do site) guardado dentro do APK, sem internet. */
public class MainActivity extends Activity {
    // Endereço interno: nada sai do celular. Os arquivos vêm da pasta assets.
    private static final String HOST = "app.meuestojo.invalid";
    private static final int PEDIR_FOTO = 1;

    private WebView tela;
    private ValueCallback<Uri[]> fotoEscolhida;

    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        tela = new WebView(this);
        tela.setBackgroundColor(0xFFF7F3E8);

        WebSettings config = tela.getSettings();
        config.setJavaScriptEnabled(true);
        config.setDomStorageEnabled(true); // onde ficam os materiais guardados
        config.setAllowFileAccess(false);
        config.setTextZoom(100);

        tela.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest pedido) {
                Uri url = pedido.getUrl();
                if (!HOST.equals(url.getHost())) return null;
                return abrir(url.getPath());
            }

            // Sem @Override: este método chegou no Android 7 (API 24), depois do android.jar usado.
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest pedido) {
                return !HOST.equals(pedido.getUrl().getHost());
            }
        });

        tela.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> retorno,
                                             FileChooserParams parametros) {
                if (fotoEscolhida != null) fotoEscolhida.onReceiveValue(null);
                fotoEscolhida = retorno;
                try {
                    startActivityForResult(parametros.createIntent(), PEDIR_FOTO);
                } catch (ActivityNotFoundException e) {
                    fotoEscolhida = null;
                    return false;
                }
                return true;
            }
        });

        setContentView(tela);
        tela.loadUrl("https://" + HOST + "/index.html");
    }

    private WebResourceResponse abrir(String caminho) {
        String arquivo = caminho.substring(1);
        try {
            return new WebResourceResponse(tipo(arquivo), "utf-8", getAssets().open(arquivo));
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Nao encontrado",
                    null, new ByteArrayInputStream(new byte[0]));
        }
    }

    private static String tipo(String arquivo) {
        if (arquivo.endsWith(".html")) return "text/html";
        if (arquivo.endsWith(".css")) return "text/css";
        if (arquivo.endsWith(".js")) return "text/javascript";
        if (arquivo.endsWith(".png")) return "image/png";
        if (arquivo.endsWith(".woff2")) return "font/woff2";
        return "application/json";
    }

    @Override
    protected void onActivityResult(int pedido, int resultado, Intent dados) {
        if (pedido == PEDIR_FOTO && fotoEscolhida != null) {
            fotoEscolhida.onReceiveValue(
                    WebChromeClient.FileChooserParams.parseResult(resultado, dados));
            fotoEscolhida = null;
        }
    }
}
