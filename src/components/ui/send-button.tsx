import React from "react"
import styled from "styled-components"
import { Loader2 } from "lucide-react"

interface SendButtonProps {
  isUploading?: boolean;
}

const SendButton = ({ isUploading }: SendButtonProps) => {
  return (
    <StyledWrapper>
      <button
        type="submit"
        disabled={isUploading}
        className={`flex items-center justify-center rounded-2xl bg-amber text-charcoal text-lg font-bold px-5 py-3 overflow-hidden transition-all duration-300 w-full shadow-lg shadow-amber/20 ${isUploading ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer hover:brightness-110'}`}
      >
        <div className="svg-wrapper flex items-center justify-center">
          {isUploading ? (
            <Loader2 className="w-5 h-5 animate-spin text-charcoal" />
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width={24}
              height={24}
              className="transition-transform duration-300 origin-center text-charcoal"
            >
              <path fill="none" d="M0 0h24v24H0z" />
              <path
                fill="currentColor"
                d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
              />
            </svg>
          )}
        </div>
        <span className="text-container">
          {isUploading ? "UPLOADING & SENDING..." : "Send Service Request"}
        </span>
      </button>
    </StyledWrapper>
  )
}

const StyledWrapper = styled.div`
  button:hover .svg-wrapper {
    animation: fly-1 0.6s ease-in-out infinite alternate;
  }

  button:hover svg {
    /* No translateX, flexbox centering does this natively as the text visually vanishes */
    transform: rotate(45deg) scale(1.1);
  }

  .text-container {
    display: inline-block;
    margin-left: 0.5rem;
    white-space: nowrap;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 0.875rem;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    max-width: 300px;
    opacity: 1;
    transform: translateX(0);
  }

  button:hover .text-container {
    max-width: 0;
    margin-left: 0;
    opacity: 0;
    transform: translateX(1.5rem);
  }

  @keyframes fly-1 {
    from {
      transform: translateY(0.1em);
    }
    to {
      transform: translateY(-0.1em);
    }
  }
`

export default SendButton
