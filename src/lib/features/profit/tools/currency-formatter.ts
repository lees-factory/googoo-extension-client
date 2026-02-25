export function formatKRW(num: number): string {
	return new Intl.NumberFormat('ko-KR', {
		minimumFractionDigits: 0,
		maximumFractionDigits: 0
	}).format(num);
}

export function formatPercent(num: number): string {
	return new Intl.NumberFormat('ko-KR', {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1
	}).format(num);
}
