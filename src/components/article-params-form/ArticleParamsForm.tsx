import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { useState, useRef, useEffect } from 'react';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';

import styles from './ArticleParamsForm.module.scss';

import {
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	ArticleStateType,
	defaultArticleState,
	OptionType,
} from 'src/constants/articleProps';
import clsx from 'clsx';

export const ArticleParamsForm = () => {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const [settingsState, setSettingsState] = useState(defaultArticleState);

	const handleToggleSidebar = () => {
		setIsSidebarOpen(!isSidebarOpen);
	};

	const isOpenSidebarStyle = () => {
		if (isSidebarOpen) {
			return clsx(styles.container, styles.container_open);
		}
		return styles.container;
	};

	const handleFontFamilyChange = (fontNew: OptionType) => {
		setSettingsState({ ...settingsState, fontFamilyOption: fontNew });
	};

	const handleFontColorsChange = (fontColorNew: OptionType) => {
		setSettingsState({ ...settingsState, fontColor: fontColorNew });
	};

	const handleBackgroundColorsChange = (backgroundColorNew: OptionType) => {
		setSettingsState({ ...settingsState, backgroundColor: backgroundColorNew });
	};

	const handleFontSizeOptionsChange = (fontSizeOptionsNew: OptionType) => {
		setSettingsState({ ...settingsState, fontSizeOption: fontSizeOptionsNew });
	};

	const handleContentWidthArrChange = (contentWidthNew: OptionType) => {
		setSettingsState({ ...settingsState, contentWidth: contentWidthNew });
	};

	const sidebarRef = useRef<HTMLDivElement>(null);

	const updateVariables = (state: ArticleStateType) => {
		const mainElement = document.querySelector('main') as HTMLElement;
		if (mainElement) {
			mainElement.style.setProperty(
				'--font-family',
				state.fontFamilyOption.value
			);
			mainElement.style.setProperty('--font-size', state.fontSizeOption.value);
			mainElement.style.setProperty('--font-color', state.fontColor.value);
			mainElement.style.setProperty(
				'--container-width',
				state.contentWidth.value
			);
			mainElement.style.setProperty('--bg-color', state.backgroundColor.value);
		}
	};

	const handleApply = (event: React.FormEvent) => {
		event.preventDefault();
		updateVariables(settingsState);
	};

	const handleReset = () => {
		setSettingsState(defaultArticleState);
		updateVariables(defaultArticleState);
	};

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				sidebarRef.current &&
				!sidebarRef.current.contains(event.target as Node) &&
				isSidebarOpen
			) {
				setIsSidebarOpen(false);
			}
		};

		if (isSidebarOpen) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isSidebarOpen]);

	return (
		<>
			<ArrowButton isOpen={isSidebarOpen} onClick={handleToggleSidebar} />
			<aside ref={sidebarRef} className={isOpenSidebarStyle()}>
				<form className={styles.form} onSubmit={handleApply}>
					<h1>ЗАДАЙТЕ ПАРАМЕТРЫ</h1>
					<div className={styles.paramElement}>
						<Select
							selected={settingsState.fontFamilyOption}
							options={fontFamilyOptions}
							onChange={handleFontFamilyChange}
							title='Шрифт'
						/>
					</div>
					<div className={styles.paramElement}>
						<RadioGroup
							name=''
							options={fontSizeOptions}
							selected={settingsState.fontSizeOption}
							onChange={handleFontSizeOptionsChange}
							title='Размер шрифта'
						/>
					</div>
					<div className={styles.paramElement}>
						<Select
							selected={settingsState.fontColor}
							options={fontColors}
							onChange={handleFontColorsChange}
							title='Цвет шрифта'
						/>
					</div>
					<div className={clsx(styles.paramElement, styles.line)}></div>
					<div className={styles.paramElement}>
						<Select
							selected={settingsState.backgroundColor}
							options={backgroundColors}
							onChange={handleBackgroundColorsChange}
							title='Цвет фона'
						/>
					</div>
					<div className={styles.paramElement}>
						<Select
							selected={settingsState.contentWidth}
							options={contentWidthArr}
							onChange={handleContentWidthArrChange}
							title='Ширина контента'
						/>
					</div>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={handleReset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
