import React from 'react'
import {Slider, SliderProps} from '@mui/material'

const SuperRange: React.FC<SliderProps> = (props) => {
    return (
        <Slider
            sx={{ // стили для слайдера // пишет студент
                width: 147,
                height: 4,
                color: '#00CC22',
                padding: '13px 0',
                '& .MuiSlider-rail': {
                    backgroundColor: '#8B8B8B',
                    opacity: 1,
                },
                '& .MuiSlider-thumb': {
                    height: 18,
                    width: 18,
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #00CC22',
                    boxShadow: 'none',
                    '&:hover, &.Mui-focusVisible, &.Mui-active': {
                        boxShadow: '0 0 0 6px rgba(0, 204, 34, 0.16)',
                    },

                    '&::before': {
                        content: '""',
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: '#00CC22',
                        boxShadow: 'none',
                    },
                },
            }}
            {...props} // отдаём слайдеру пропсы если они есть (value например там внутри)
        />
    )
}

export default SuperRange
