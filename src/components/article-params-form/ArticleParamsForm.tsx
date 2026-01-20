import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { useState, useRef } from 'react'
import clsx from 'clsx';
import styles from './ArticleParamsForm.module.scss';
import { fontColors, backgroundColors, contentWidthArr, fontSizeOptions, fontFamilyOptions, defaultArticleState } from 'src/constants/articleProps';
import { FormValues } from 'src/index';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';

export const ArticleParamsForm = (props: { handleOptions: (formValues: FormValues) => void; }) => {
	const formRef = useRef<HTMLDivElement>(null);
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
		props.handleOptions({
			fontFamily: defaultArticleState.fontFamilyOption.value,
			fontSize: defaultArticleState.fontSizeOption.value,
			fontColor: defaultArticleState.fontColor.value,
			containerWidth: defaultArticleState.contentWidth.value,
			bgColor: defaultArticleState.backgroundColor.value,
		});
	}

	function setOptions() {
		props.handleOptions({
			fontFamily: font.value,
			fontSize: fontSize.value,
			fontColor: fontColor.value,
			containerWidth: contentWidth.value,
			bgColor: backColor.value,
		});
		setIsOpen(false);
	}

	useOutsideClickClose({
		isOpen: isOpen,
		onChange: setIsOpen,
		rootRef: formRef
	})
	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={toggleForm} />
			<aside ref={formRef} className={clsx(styles.container, {
				[styles.container_open]: isOpen
			})}>
				<form className={styles.form} onReset={resetOptions} onSubmit={(e: React.FormEvent) => {
					e.preventDefault();
					setOptions();
				}}>
					<Select title='шрифт' selected={font} options={fontFamilyOptions} onChange={SetFont}></Select>
					<RadioGroup title='размер шрифта' name='font-size' options={fontSizeOptions} selected={fontSize} onChange={SetFontSize}></RadioGroup>
					<Select title='цвет шрифта' selected={fontColor} options={fontColors} onChange={SetFontColor}></Select>
					<Separator></Separator>
					<Select title='цвет фона' selected={backColor} options={backgroundColors} onChange={SetBackColor}></Select>
					<Select title='ширина контента' selected={contentWidth} options={contentWidthArr} onChange={SetContentWidth}></Select>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
