import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties } from 'react';
import clsx from 'clsx';
import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState } from './constants/articleProps';
import { useState } from 'react'
import './styles/index.scss';
import styles from './styles/index.module.scss';


const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

export type FormValues = {
	fontFamily: string,
	fontSize: string,
	fontColor: string,
	containerWidth: string,
	bgColor: string,
}

export type optionsType = {
	'--font-family': string,
	'--font-size': string,
	'--font-color': string,
	'--container-width': string,
	'--bg-color': string,
}

const App = () => {
	const [options, setOptions] = useState({
		'--font-family': defaultArticleState.fontFamilyOption.value,
		'--font-size': defaultArticleState.fontSizeOption.value,
		'--font-color': defaultArticleState.fontColor.value,
		'--container-width': defaultArticleState.contentWidth.value,
		'--bg-color': defaultArticleState.backgroundColor.value,
	})
	
	const handleOptions  = (newOptions: FormValues) => {
		setOptions({
			'--font-family': newOptions.fontFamily,
			'--font-size': newOptions.fontSize,
			'--font-color': newOptions.fontColor,
			'--container-width': newOptions.containerWidth,
			'--bg-color': newOptions.bgColor,
		});
	};
	
	return (
		<main
			className={clsx(styles.main)}
			style={options as CSSProperties}>
			<ArticleParamsForm handleOptions={handleOptions} />
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
