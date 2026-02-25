export const toastState = $state({ message: '', visible: false });

let timer: ReturnType<typeof setTimeout> | null = null;

export function showToast(msg: string, duration = 2000) {
	if (timer) clearTimeout(timer);
	toastState.message = msg;
	toastState.visible = true;
	timer = setTimeout(() => {
		toastState.visible = false;
	}, duration);
}
