// Read-only git proxy so that `git clone https://stan.ulbrych.org/cpython`
// works on machines that cannot reach github.com.
const UPSTREAM = "https://github.com/python/cpython.git";

export async function onRequest({ request, params, next }) {
  const path = (params.path || []).join("/");
  const url = new URL(request.url);

  // Only the two endpoints a fetch/clone needs; everything else is the static site.
  const isRefs =
    path === "info/refs" &&
    request.method === "GET" &&
    url.searchParams.get("service") === "git-upload-pack";
  const isUploadPack = path === "git-upload-pack" && request.method === "POST";
  if (!isRefs && !isUploadPack) return next();

  return fetch(new Request(`${UPSTREAM}/${path}${url.search}`, request));
}
