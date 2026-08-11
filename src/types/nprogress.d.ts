declare module "nprogress" {
  interface NProgress {
    configure(options: { showSpinner?: boolean }): NProgress;
    start(): NProgress;
    done(force?: boolean): NProgress;
  }

  const nProgress: NProgress;
  export default nProgress;
}
