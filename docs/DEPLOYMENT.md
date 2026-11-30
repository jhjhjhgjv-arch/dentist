# Cloudflare Workers Builds

In the Cloudflare dashboard, create a Worker named `dentist-demo` to match `wrangler.jsonc`, then connect the GitHub repository under the Worker's **Settings > Build**. These are the intended settings. Dashboard setup and Worker name availability are unverified. [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

| Setting                          | Value                                       |
| -------------------------------- | ------------------------------------------- |
| Git repository                   | `jhjhjhgjv-arch/dentist`                    |
| Production branch                | `main`                                      |
| Root directory                   | Leave empty to build at the repository root |
| Build command                    | `pnpm exec opennextjs-cloudflare build`     |
| Deploy command                   | `pnpm exec opennextjs-cloudflare deploy`    |
| Preview command (other branches) | `pnpm exec wrangler versions upload`        |

Enable preview builds if you want builds on branches other than `main`. The chosen preview command creates a Worker version and a Version URL with the resources configured for that version. Execution of these exact commands in the connected Cloudflare project is unverified. [Workers Builds preview command](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#preview-command) · [OpenNext adapter guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/)

The build image documents support for `.nvmrc`. If the build does not select Node.js 24 from that file, set `NODE_VERSION=24` in **Settings > Build > Build variables and secrets**. Node.js selection in the connected project is unverified. [Workers Builds build image](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/)

Add any `NEXT_PUBLIC_*` values and build-time secrets in **Build variables and secrets**. Use `NEXT_PUBLIC_*` only for public values. Keep all secrets out of the repository, and keep the Cloudflare-generated Workers Builds API token in Cloudflare only. [OpenNext adapter guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) · [Workers Builds API token](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#api-token)
