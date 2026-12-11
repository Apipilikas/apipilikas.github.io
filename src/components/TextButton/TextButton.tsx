import React, { useState } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { joinProps } from '../../utils/propUtils';
import BaseButton, { BaseButtonProps } from '../BaseButton/BaseButton';
import AnimatedText from '../AnimatedText';

export interface TextButtonProps extends BaseButtonProps {
    caption: string,
}

export default function TextButton({ style, caption, className, link, onClick, disabled }: TextButtonProps) {
    return (
        <BaseButton 
            className={joinProps("text-button", className)}
            link={link}
            onClick={onClick}
            style={style}
            disabled={disabled}
        >
            <AnimatedText caption={caption}/>
        </BaseButton>
    )
}