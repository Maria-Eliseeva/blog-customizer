import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { useState, useEffect } from 'react'
import clsx from 'clsx';
import styles from './ArticleParamsForm.module.scss';
import { fontColors, backgroundColors, contentWidthArr, fontSizeOptions, fontFamilyOptions, defaultArticleState } from 'src/constants/articleProps';
import { optionsType } from 'src/index';


const defaultOptions: optionsType = {
		'--font-family': defaultArticleState.fontFamilyOption.value,
		'--font-size': defaultArticleState.fontSizeOption.value,
		'--font-color': defaultArticleState.fontColor.value,
		'--container-width': defaultArticleState.contentWidth.value,
		'--bg-color': defaultArticleState.backgroundColor.value,
	};

	
export const ArticleParamsForm = (props: { handleOptions: (options: optionsType) => void }) => {
	const [isOpen, setIsOpen] = useState(false);
	const toggleForm = () => {
		setIsOpen(!isOpen);
	};

	const [font, SetFont] = useState(defaultArticleState.fontFamilyOption);
	const [fontSize, SetFontSize] = useState(defaultArticleState.fontSizeOption);
	const [fontColor, SetFontColor] = useState(defaultArticleState.fontColor);
	const [backColor, SetBackColor] = useState(defaultArticleState.backgroundColor);
	const [contentWidth, SetContentWidth] = useState(defaultArticleState.contentWidth);

	function resetOptions() {
		SetFont(defaultArticleState.fontFamilyOption);
		SetFontSize(defaultArticleState.fontSizeOption);
		SetFontColor(defaultArticleState.fontColor);
		SetBackColor(defaultArticleState.backgroundColor);
		SetContentWidth(defaultArticleState.contentWidth);
		props.handleOptions(defaultOptions);
	}

	function setOptions() {
		const options: optionsType = {
			'--font-family': font.value,
			'--font-size': fontSize.value,
			'--font-color': fontColor.value,
			'--container-width': contentWidth.value,
			'--bg-color': backColor.value,
		};
		props.handleOptions(options);
	}
	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={toggleForm} />
			<aside className={clsx(styles.container, {
				[styles.container_open]: isOpen
			})}>
				<form className={styles.form} onSubmit={(e: React.FormEvent) => {
					e.preventDefault();
				}}>
					<Select title='шрифт' selected={font} options={fontFamilyOptions} onChange={SetFont}></Select>
					<RadioGroup title='размер шрифта' name='font-size' options={fontSizeOptions} selected={fontSize} onChange={SetFontSize}></RadioGroup>
					<Select title='цвет шрифта' selected={fontColor} options={fontColors} onChange={SetFontColor}></Select>
					<Separator></Separator>
					<Select title='цвет фона' selected={backColor} options={backgroundColors} onChange={SetBackColor}></Select>
					<Select title='ширина контента' selected={contentWidth} options={contentWidthArr} onChange={SetContentWidth}></Select>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' onClick={resetOptions} />
						<Button title='Применить' htmlType='submit' type='apply' onClick={setOptions} />
					</div>
				</form>
			</aside>
		</>
	);
};
